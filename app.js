
"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const trunc=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;

/* ===== Catálogo: 16 domínios › áreas › tópicos ===== */
const RAW=[
{id:'formal',n:'Ciências formais',sh:'Formais',c:'#a78bfa',cl:0,rel:['natural','engineering','digital','economy','education'],
f:['Estruturas, números, lógica e modelos para descrever padrões.','Raciocínio abstrato, rigor e capacidade de modelar problemas.','Sustenta ciências, engenharia, computação e economia.'],
a:[['Matemática','Aritmética|Álgebra|Álgebra linear|Geometria analítica|Cálculo I|Cálculo II|Cálculo III|Equações diferenciais|Números complexos|Análise matemática|Geometria e topologia|Matemática aplicada'],['Estatística e probabilidade','Estatística descritiva|Probabilidade|Inferência estatística|Desenho de experimentos|Estatística aplicada|Probabilidade e estatística aplicadas'],['Lógica e fundamentos','Lógica formal|Teoria dos conjuntos|Demonstrações|Filosofia da matemática'],['Modelagem e dados','Modelagem matemática|Pesquisa operacional|Visualização de dados']]},
{id:'natural',n:'Ciências naturais',sh:'Naturais',c:'#38bdf8',cl:0,rel:['earth','health','engineering','frontier'],
f:['Leis e processos da matéria, da energia, da vida e do universo.','Observação, método experimental e visão quantitativa da natureza.','Explica fenômenos e abastece saúde, engenharia e tecnologia.'],
a:[['Física','Mecânica|Termodinâmica|Eletromagnetismo|Óptica e ondas|Física moderna|Física geral|Fenomenologia clássica e aplicações|Partículas elementares e campos|Física nuclear|Física atômica e molecular|Fluidos, plasmas e descargas elétricas|Física da matéria condensada'],['Química','Química geral|Química orgânica|Físico-química|Bioquímica|Química inorgânica|Química analítica'],['Biologia','Biologia celular|Genética|Evolução|Microbiologia|Biologia geral'],['Astronomia','Astronomia observacional|Cosmologia|Astrofísica|Astronomia de posição e mecânica celeste|Astrofísica estelar|Astrofísica do meio interestelar|Astrofísica extragaláctica|Astrofísica do Sistema Solar|Instrumentação astronômica'],['Radiação','Radiação eletromagnética|Radioatividade|Radiação ionizante|Proteção radiológica|Radiação solar'],['Genética e mutagênese','Genética quantitativa|Genética molecular e de microrganismos|Genética vegetal|Genética animal|Genética humana e médica|Mutagênese'],['Botânica','Paleobotânica|Morfologia vegetal|Fisiologia vegetal|Taxonomia vegetal|Fitogeografia|Botânica aplicada'],['Zoologia','Paleozoologia|Morfologia dos grupos recentes|Fisiologia dos grupos recentes|Comportamento animal|Taxonomia dos grupos recentes|Zoologia aplicada'],['Citologia e morfologia','Citologia e biologia celular|Embriologia|Histologia|Anatomia'],['Bioquímica e biologia molecular','Química de macromoléculas|Bioquímica de microrganismos|Metabolismo e bioenergética|Biologia molecular|Enzimologia']]},
{id:'earth',n:'Terra e ambiente',sh:'Terra',c:'#34d399',cl:0,rel:['health','daily','humanities'],
f:['Planeta, clima, ecossistemas, oceanos e a história da vida.','Leitura de sistemas complexos e de longos períodos de tempo.','Ajuda em decisões ambientais, de território e de recursos.'],
a:[['Geologia','Mineralogia|Estratigrafia|Vulcanismo e tectônica|Geofísica|Geodésia|Geografia física'],['Paleontologia','Fósseis e fossilização|Evolução dos vertebrados|Micropaleontologia'],['Clima e oceanos','Meteorologia|Oceanografia|Mudanças climáticas'],['Ecologia','Ecossistemas|Biodiversidade|Conservação|Ecologia teórica|Ecologia de ecossistemas|Ecologia aplicada'],['Agronomia','Ciência do solo|Fitossanidade|Fitotecnia|Floricultura e jardins|Agrometeorologia|Extensão rural'],['Ciências florestais','Silvicultura|Manejo florestal|Operações florestais|Produtos florestais|Conservação da natureza|Energia de biomassa florestal'],['Pesca e aquicultura','Recursos pesqueiros marinhos|Recursos pesqueiros de águas interiores|Aquicultura|Engenharia de pesca'],['Zootecnia','Etologia dos animais domésticos|Melhoramento genético animal|Nutrição e alimentação animal|Pastagem e forragicultura|Produção animal'],['Ciências oceânicas','Oceanografia biológica|Oceanografia física|Oceanografia química|Oceanografia geológica']]},
{id:'health',n:'Saúde e ciências da vida',sh:'Saúde',c:'#fb7185',cl:0,rel:['physical','mind','daily'],
f:['Corpo humano, cuidado, prevenção e saúde coletiva.','Compreensão do corpo, atenção a evidências e cuidado.','Apoia escolhas de saúde, nutrição e prevenção no dia a dia.'],
a:[['Anatomia e fisiologia','Anatomia humana|Fisiologia|Neurociência'],['Medicina','Semiologia|Farmacologia|Primeiros socorros|Clínica médica|Cirurgia|Saúde materno-infantil|Psiquiatria|Patologia clínica|Radiologia médica|Medicina legal|Biomedicina'],['Nutrição','Macronutrientes|Dietética|Nutrição esportiva|Bioquímica da nutrição|Análise nutricional de populações|Desnutrição e desenvolvimento'],['Saúde coletiva','Epidemiologia|Prevenção|Políticas de saúde|Saúde pública|Medicina preventiva'],['Farmácia','Farmacologia clínica|Farmacotécnica|Assistência farmacêutica|Interações medicamentosas|Farmacovigilância|Farmacotecnia|Farmacognosia|Análise toxicológica|Controle de medicamentos|Bromatologia'],['Enfermagem','Fundamentos de enfermagem|Sinais vitais|Biossegurança|Administração de medicamentos|Cuidados com feridas|Enfermagem médico-cirúrgica|Enfermagem obstétrica|Enfermagem pediátrica|Enfermagem psiquiátrica|Enfermagem de doenças contagiosas|Enfermagem de saúde pública'],['Odontologia','Clínica odontológica|Cirurgia bucomaxilofacial|Ortodontia|Odontopediatria|Periodontia|Endodontia|Radiologia odontológica|Odontologia preventiva|Materiais odontológicos'],['Fonoaudiologia e reabilitação','Fonoaudiologia|Fisioterapia|Terapia ocupacional|Educação física'],['Medicina veterinária','Clínica e cirurgia animal|Medicina veterinária preventiva|Patologia animal|Reprodução animal|Inspeção de produtos de origem animal'],['Fisiologia e biofísica','Fisiologia geral|Fisiologia de órgãos e sistemas|Fisiologia do esforço|Fisiologia comparada|Biofísica molecular|Biofísica celular|Biofísica de processos e sistemas|Radiologia e fotobiologia'],['Imunologia','Imunoquímica|Imunologia celular|Imunogenética|Imunologia aplicada'],['Microbiologia e parasitologia','Biologia e fisiologia dos microrganismos|Microbiologia aplicada|Protozoologia de parasitos|Helmintologia de parasitos|Entomologia e malacologia de parasitos'],['Farmacologia e toxicologia','Farmacologia geral|Farmacologia autonômica|Neuropsicofarmacologia|Farmacologia cardiorrenal|Farmacologia bioquímica e molecular|Etnofarmacologia|Toxicologia']]},
{id:'engineering',n:'Engenharia e sistemas',sh:'Engenharia',c:'#60a5fa',cl:1,rel:['digital','creative','frontier'],
f:['Projetar, construir, integrar e manter sistemas físicos.','Resolução de problemas com restrições reais e uso de modelos.','Transforma ciência em máquinas, circuitos, estruturas e automação.'],
a:[['Eletrônica e elétrica','Análise de circuitos|Eletrônica digital|Sinais e sistemas|Sistemas de controle|Materiais elétricos|Instrumentação e medidas|Sistemas de potência|Eletrônica industrial e controles|Telecomunicações'],['Mecânica e materiais','Estática|Dinâmica|Resistência dos materiais|Ciência dos materiais|Fenômenos de transporte|Engenharia térmica|Mecânica dos sólidos|Projetos de máquinas|Processos de fabricação'],['Automação','Robótica|Mecatrônica|Automação industrial|Engenharia mecatrônica'],['Civil e ambiental','Estruturas|Hidráulica|Saneamento|Construção civil|Geotecnia|Engenharia hidráulica|Infraestrutura de transportes'],['Fluidos e aerodinâmica','Mecânica dos fluidos|Aerodinâmica|Hidrodinâmica|Aerodinâmica de veículos|Turbomáquinas'],['Engenharia de minas','Pesquisa mineral|Lavra|Tratamento de minérios'],['Metalurgia e materiais','Instalações e equipamentos metalúrgicos|Metalurgia extrativa|Metalurgia de transformação|Metalurgia física|Materiais não metálicos'],['Engenharia química','Processos industriais|Operações industriais e equipamentos|Tecnologia química'],['Engenharia sanitária','Recursos hídricos|Tratamento de águas|Saneamento básico|Saneamento ambiental'],['Engenharia de produção','Gerência de produção|Pesquisa operacional na produção|Engenharia do produto|Engenharia econômica'],['Engenharia nuclear','Aplicações de radioisótopos|Fusão controlada|Combustível nuclear|Tecnologia de reatores'],['Engenharia de transportes','Planejamento de transportes|Veículos e equipamentos de controle|Operações de transportes'],['Engenharia naval e oceânica','Hidrodinâmica de embarcações|Estruturas navais e oceânicas|Máquinas marítimas|Projetos e construção naval'],['Engenharia aeroespacial','Aerodinâmica de aeronaves|Dinâmica de voo|Estruturas aeroespaciais|Materiais e processos aeroespaciais|Propulsão aeroespacial|Sistemas aeroespaciais'],['Engenharia biomédica','Bioengenharia|Engenharia médica'],['Engenharia agrícola','Máquinas e implementos agrícolas|Engenharia de água e solo|Processamento de produtos agrícolas|Construções rurais e ambiência|Energização rural'],['Ciência e tecnologia de alimentos','Ciência de alimentos|Tecnologia de alimentos|Engenharia de alimentos'],['Engenharias especializadas','Engenharia têxtil|Engenharia de armamentos|Engenharia de agrimensura|Engenharia cartográfica|Química industrial']]},
{id:'digital',n:'Computação e tecnologias',sh:'Computação',c:'#22d3ee',cl:1,rel:['economy','communication','creative','frontier'],
f:['Software, inteligência artificial, redes e criação digital.','Pensamento algorítmico, automação e construção de produtos.','Aumenta a produtividade em quase todo campo de trabalho.'],
a:[['Programação','Lógica de programação|Python|JavaScript|Estruturas de dados|Algoritmos'],['Inteligência artificial','Aprendizado de máquina|Redes neurais|Processamento de linguagem natural|Visão computacional'],['Sistemas e redes','Sistemas operacionais|Redes de computadores|Bancos de dados|Cibersegurança'],['Interfaces e produto','UX/UI|Prototipagem|Acessibilidade digital'],['Ciência da computação','Teoria da computação|Matemática da computação|Metodologia e técnicas da computação|Sistemas de computação']]},
{id:'humanities',n:'Humanidades e sociedade',sh:'Humanidades',c:'#f472b6',cl:2,rel:['communication','economy','mind','spiritual','education'],
f:['Ideias, culturas, instituições e modos de viver em sociedade.','Pensamento crítico, contexto histórico e argumentação.','Ajuda a entender decisões coletivas, leis e debates públicos.'],
a:[['Filosofia','Epistemologia|Ética|Metafísica|Filosofia da mente|História da filosofia|Filosofia brasileira'],['História','História antiga|História do Brasil|História da ciência|História antiga e medieval|História moderna e contemporânea|História da América|Teoria e filosofia da história'],['Sociedade e cultura','Teoria social|Antropologia|Cultura e mídia'],['Direito e política','Direito constitucional|Ciência política|Relações internacionais|Teoria política|Políticas públicas|Política internacional|Diplomacia|Carreira militar'],['Ciência jurídica','Teoria do direito|Direito público|Direito privado|Direitos especiais'],['Planejamento urbano e regional','Fundamentos do planejamento urbano|Métodos de planejamento urbano e regional|Serviços urbanos e regionais'],['Demografia','Distribuição espacial da população|Tendência populacional|Dinâmica demográfica|Nupcialidade e família|Demografia histórica|População e políticas públicas|Fontes de dados demográficos'],['Sociologia e ciências sociais','Fundamentos da sociologia|Sociologia do conhecimento|Sociologia do desenvolvimento|Sociologia urbana|Sociologia rural|Sociologia da saúde|Ciências sociais|Estudos sociais|Serviço social|Fundamentos do serviço social|Serviço social aplicado'],['Antropologia e arqueologia','Teoria antropológica|Etnologia indígena|Antropologia urbana|Antropologia rural|Populações afro-brasileiras|Teoria e método arqueológico|Arqueologia pré-histórica|Arqueologia histórica'],['Geografia','Geografia humana|Geografia regional'],['Economia doméstica e turismo','Economia doméstica|Turismo|Secretariado executivo'],['Sistema judiciário','Organização do Judiciário brasileiro|Processo civil|Processo penal|Direito internacional público|Cortes internacionais']]},
{id:'economy',n:'Economia e negócios',sh:'Economia',c:'#fbbf24',cl:1,rel:['communication','daily'],
f:['Recursos, organizações, decisões, finanças e criação de valor.','Leitura de incentivos, números e risco.','Apoia finanças pessoais, carreira e criação de negócios.'],
a:[['Economia','Microeconomia|Macroeconomia|Econometria|Teoria econômica|Métodos quantitativos em economia|Economia monetária e fiscal|Crescimento e planejamento econômico|Economia internacional|Economia dos recursos humanos|Economia industrial|Economia do bem-estar social|Economia regional e urbana|Economia agrária e dos recursos naturais'],['Finanças','Investimentos|Mercado de capitais|Finanças pessoais'],['Contabilidade','Contabilidade financeira|Análise de balanços|Custos|Ciências contábeis|Ciências atuariais'],['Administração','Administração de empresas|Administração pública|Administração de setores específicos|Administração hospitalar|Administração rural'],['Negócios','Empreendedorismo|Marketing|Gestão de projetos|Negociação']]},
{id:'communication',n:'Linguagens e comunicação',sh:'Linguagens',c:'#fb923c',cl:2,rel:['creative','education'],
f:['Expressar, compreender, argumentar e traduzir ideias.','Clareza, persuasão, escuta e domínio de idiomas.','Melhora estudo, trabalho e relações.'],
a:[['Idiomas','Inglês|Italiano|Espanhol|Linguística'],['Escrita','Escrita criativa|Redação técnica|Revisão de texto'],['Fala e persuasão','Oratória|Retórica|Dicção|Storytelling'],['Tradução e semiótica','Tradução|Semiótica'],['Ciência da informação','Teoria da informação|Biblioteconomia|Arquivologia|Museologia'],['Jornalismo e mídia','Teoria da comunicação|Jornalismo e editoração|Rádio e televisão|Relações públicas e propaganda|Comunicação visual'],['Ciência da linguagem','Teoria e análise linguística|Linguística histórica|Sociolinguística e dialetologia|Psicolinguística|Linguística aplicada|Filosofia da linguagem'],['Letras','Língua portuguesa|Línguas estrangeiras modernas|Línguas clássicas|Línguas indígenas|Literaturas vernáculas|Literaturas estrangeiras|Literatura comparada'],['Gramática','Morfologia|Sintaxe|Ortografia e acentuação|Concordância e regência|Pontuação'],['Literatura','Literatura brasileira|Literatura portuguesa|Literatura mundial|Teoria literária|Poesia e métrica']]},
{id:'creative',n:'Artes, design e criação',sh:'Artes',c:'#c084fc',cl:1,rel:['daily'],
f:['Imaginação, forma, som e construção de experiências.','Sensibilidade estética, técnica e expressão pessoal.','Serve a produtos, cultura, comunicação e bem-estar.'],
a:[['Música','Teoria musical|Violão|Piano|Composição|Regência|Canto'],['Design','Design gráfico|Tipografia|Teoria das cores|Modelagem 3D|Desenho industrial|Programação visual|Desenho de produto|Desenho de moda|Desenho de projetos|Decoração'],['Artes visuais','Desenho|Pintura|Fotografia|Cinema|Artes plásticas|Escultura|Cerâmica|Tecelagem|Artes do vídeo'],['Arquitetura','Projeto arquitetônico|História da arquitetura|Fundamentos de arquitetura e urbanismo|Projeto de arquitetura|Tecnologia de arquitetura|Paisagismo'],['Artes cênicas e cinema','Teatro|Dramaturgia|Cenografia|Interpretação|Coreografia|Ópera|Roteiro e direção|Educação artística']]},
{id:'education',n:'Educação e investigação',sh:'Educação',c:'#a3e635',cl:2,rel:['mind'],
f:['Aprender, ensinar, investigar e compartilhar conhecimento.','Método, organização do estudo e comunicação de resultados.','Acelera o aprendizado de qualquer outro domínio.'],
a:[['Pedagogia','Didática|Planejamento de aulas|Avaliação da aprendizagem|Currículo|Fundamentos da educação|Administração educacional|Planejamento e avaliação educacional|Orientação educacional'],['Pesquisa','Metodologia científica|Revisão de literatura|Escrita acadêmica'],['Divulgação','Divulgação científica|Comunicação de dados']]},
{id:'daily',n:'Vida prática e cotidiano',sh:'Cotidiano',c:'#facc15',cl:1,rel:['physical'],
f:['Competências que sustentam autonomia e cuidado no dia a dia.','Autonomia, praticidade e planejamento.','Facilita moradia, alimentação, imprevistos e organização.'],
a:[['Culinária','Técnicas básicas de cozinha|Confeitaria|Gastronomia molecular|Fermentação'],['Casa e jardim','Jardinagem|Reparos domésticos|Organização'],['Sobrevivência','Orientação e navegação|Primeiros socorros em campo|Acampamento'],['Veículos e pilotagem','Dirigir carro|Andar de bicicleta|Legislação de trânsito|Direção defensiva'],['Costura e alfaiataria','Costura à mão|Costura à máquina|Modelagem|Alfaiataria|Ajustes e barras']]},
{id:'physical',n:'Corpo, movimento e sentidos',sh:'Corpo',c:'#2dd4bf',cl:2,rel:['mind'],
f:['Capacidades corporais, coordenação, percepção e movimento.','Força, mobilidade, coordenação e consciência corporal.','Sustenta disposição, desempenho e prevenção de lesões.'],
a:[['Condicionamento','Calistenia|Musculação|Corrida|Mobilidade'],['Artes do movimento','Artes marciais|Ioga|Dança'],['Coordenação e sentidos','Coordenação motora|Ambidestria|Percepção sensorial|Equilíbrio'],['Biomecânica','Biomecânica do movimento|Prevenção de lesões']]},
{id:'mind',n:'Mente e autoconhecimento',sh:'Mente',c:'#818cf8',cl:2,rel:['spiritual'],
f:['Atenção, aprendizagem, emoções e compreensão de si.','Foco, memória, regulação emocional e autoconhecimento.','Apoia estudo, decisões e relações.'],
a:[['Psicologia','Psicologia cognitiva|Psicologia social|Psicologia do desenvolvimento|Psicologia experimental|Psicologia fisiológica|Psicologia comparada|Psicologia do trabalho'],['Aprendizagem','Memorização|Aprender a aprender|Pensamento crítico|Foco e atenção'],['Emoções','Inteligência emocional|Regulação emocional'],['Autoconhecimento','Reflexão guiada|Valores pessoais']]},
{id:'spiritual',n:'Espiritualidade e sentido',sh:'Espírito',c:'#e879f9',cl:2,rel:[],
f:['Tradições, práticas e perguntas sobre sentido e propósito.','Contemplação, valores e reflexão ética.','Oferece direção e calma para decisões de vida.'],
a:[['Práticas contemplativas','Meditação|Mindfulness|Respiração consciente'],['Tradições e sentido','Estoicismo|Filosofia oriental|Religiões comparadas'],['Ética de vida','Propósito|Ética pessoal|Gratidão'],['Teologia','História da teologia|Teologia moral|Teologia sistemática|Teologia pastoral|Carreira religiosa']]},
{id:'frontier',n:'Fronteiras emergentes',sh:'Fronteiras',c:'#5eead4',cl:2,rel:[],
f:['Temas que nascem e conectam várias áreas ao mesmo tempo.','Curiosidade, visão de futuro e leitura de tendências.','Prepara para campos que ainda estão se formando.'],
a:[['Quântica e materiais','Computação quântica|Nanotecnologia'],['Biotecnologia','Edição genética|Biologia sintética'],['Espaço','Exploração espacial|Astrobiologia'],['Futuro e sociedade','Realidade virtual e aumentada|Longevidade|Ética da IA']]}
];

/* ===== Trilhas curadas: antes de começar + guia de 5 níveis ===== */
const G={
'calculo iii':{what:'Cálculo de funções de várias variáveis: derivadas parciais, integrais múltiplas e cálculo vetorial.',why:'Aparece em física, engenharia, gráficos 3D e otimização com várias variáveis.',base:[['Cálculo II','f'],['Geometria analítica','f'],['Álgebra linear','h']],how:'Exige muita prática com exercícios e visualização em 3D. Costuma pedir de 60 a 90 horas de estudo, mas varia conforme a ementa.',first:'Desenhe as curvas de nível de f(x, y) = x² + y² e descreva o que muda ao se afastar da origem.',next:['Equações diferenciais','Eletromagnetismo'],
lv:[['Básico','Ler funções de várias variáveis, curvas de nível, limites e continuidade em R².','Interpretar o mapa de curvas de nível de um relevo.'],['Fácil','Calcular derivadas parciais, gradiente e plano tangente.','Achar a direção de maior subida de f(x, y) = x²y.'],['Médio','Resolver integrais duplas e triplas, mudar de coordenadas e achar extremos com multiplicadores de Lagrange.','Calcular o volume de uma esfera em coordenadas esféricas.'],['Difícil','Trabalhar com campos vetoriais, integrais de linha e de superfície e campos conservativos.','Calcular o trabalho de uma força ao longo de uma curva.'],['Avançado','Aplicar e demonstrar os teoremas de Green, Stokes e da Divergência.','Calcular o fluxo de um campo através de uma superfície fechada.']]},
'algebra linear':{what:'Estudo de vetores, matrizes e transformações lineares.',why:'É a linguagem de gráficos 3D, aprendizado de máquina, física e sistemas de equações.',base:[['Geometria analítica','h'],['Álgebra','f']],how:'Mistura cálculo mecânico com ideias abstratas. Vale alternar contas à mão e visualização geométrica.',first:'Resolva por escalonamento o sistema x + y = 3 e x − y = 1 e desenhe as duas retas.',next:['Aprendizado de máquina','Cálculo III'],
lv:[['Básico','Operar com vetores e resolver sistemas lineares simples.','Resolver um sistema 2×2 por escalonamento.'],['Fácil','Multiplicar matrizes, calcular determinantes e inversas.','Inverter uma matriz 3×3.'],['Médio','Usar espaços vetoriais, base, dimensão e transformações lineares.','Escrever a matriz de uma rotação no plano.'],['Difícil','Calcular autovalores e autovetores e diagonalizar.','Calcular A^n por diagonalização.'],['Avançado','Usar produto interno, ortogonalização, teorema espectral e SVD.','Comprimir uma imagem com SVD.']]},
'aprendizado de maquina':{what:'Métodos em que um programa aprende padrões a partir de dados em vez de seguir regras escritas à mão.',why:'Está em recomendações, reconhecimento de imagem, previsão e análise de dados.',base:[['Álgebra linear','f'],['Probabilidade','f'],['Python','f'],['Cálculo II','h']],how:'Combina teoria e prática. O mais comum é alternar curso, projeto pequeno com dados reais e leitura de documentação.',first:'Treine um classificador simples com uma biblioteca pronta e compare a acurácia no treino e no teste.',next:['Redes neurais','Processamento de linguagem natural','Visão computacional'],
lv:[['Básico','Entender o que são dados, rótulos e treinar um modelo.','Separar à mão e-mails em spam e não spam.'],['Fácil','Usar regressão linear e logística com biblioteca e dividir treino e teste.','Prever o preço de casas a partir de poucos atributos.'],['Médio','Aplicar validação cruzada, regularização e engenharia de atributos.','Comparar modelos por métricas e reduzir overfitting.'],['Difícil','Implementar gradiente descendente e redes neurais simples e ajustar hiperparâmetros.','Treinar uma rede do zero para reconhecer dígitos.'],['Avançado','Avaliar com rigor, ler artigos e entregar projetos completos.','Reproduzir o resultado de um artigo.']]},
'python':{what:'Linguagem de programação legível, muito usada em dados, automação e ensino.',why:'Serve para automatizar tarefas, analisar dados e prototipar ideias rapidamente.',base:[['Lógica de programação','f']],how:'Aprende-se melhor escrevendo código todo dia, mesmo que pouco. Pequenos projetos pessoais ajudam a fixar.',first:'Escreva um programa que imprime a tabuada de um número lido do teclado.',next:['Estruturas de dados','Algoritmos','Aprendizado de máquina'],
lv:[['Básico','Usar variáveis, condicionais e laços.','Imprimir a tabuada de um número.'],['Fácil','Escrever funções e usar listas e dicionários.','Contar a frequência de palavras em um texto.'],['Médio','Ler arquivos, criar classes, módulos e testes simples.','Organizar uma planilha de gastos em CSV.'],['Difícil','Usar NumPy e pandas, consumir APIs e tratar erros.','Analisar um conjunto com um milhão de linhas.'],['Avançado','Projetar arquitetura, concorrência e empacotamento com revisão de código.','Publicar uma biblioteca com testes automáticos.']]},
'robotica':{what:'Projeto de máquinas que percebem o ambiente, decidem e agem.',why:'Junta mecânica, eletrônica e software em produtos reais, de fábricas a drones.',base:[['Mecânica','f'],['Eletrônica digital','f'],['Python','h'],['Sistemas de controle','h']],how:'Aprende-se montando. Um kit simples com microcontrolador já ensina sensores, motores e depuração.',first:'Monte um circuito com LED e botão em um microcontrolador e faça o LED acender ao apertar.',next:['Mecatrônica','Automação industrial'],
lv:[['Básico','Reconhecer sensores, atuadores e montar um circuito simples.','LED acionado por um botão.'],['Fácil','Ler um sensor e acionar um motor por código.','Robô seguidor de linha.'],['Médio','Usar cinemática simples e controle PID básico.','Braço de dois elos que alcança um ponto.'],['Difícil','Fazer localização, mapeamento e usar ROS.','Navegação autônoma em simulação.'],['Avançado','Planejar movimento, fundir sensores e integrar mecânica, eletrônica e software.','Robô móvel que desvia de obstáculos em ambiente real.']]},
'meditacao':{what:'Prática de treinar a atenção, em geral observando respiração, corpo ou pensamentos.',why:'Muita gente a usa para treinar foco e pausar antes de reagir. Não substitui cuidado de saúde.',base:[],how:'Começa com poucos minutos por dia. A regularidade pesa mais que a duração de cada sessão.',first:'Sente-se por 5 minutos, observe a respiração e volte a ela toda vez que a atenção se dispersar.',next:['Mindfulness','Respiração consciente'],
lv:[['Básico','Sentar e observar a respiração por 5 minutos.','Uma sessão curta, guiada por áudio.'],['Fácil','Praticar 10 a 15 minutos quase todo dia.','Uma semana seguida de sessões curtas.'],['Médio','Notar a divagação e voltar sem se julgar.','Contar quantas vezes voltou à respiração.'],['Difícil','Variar o foco: corpo, sons e pensamentos.','Sessão de varredura corporal de 20 minutos.'],['Avançado','Manter prática estável e integrada à rotina.','Participar de um retiro curto ou grupo de prática.']]}
};
const GEN=[['Básico','Reconhece os termos e as ideias principais.'],['Fácil','Resolve exercícios guiados.'],['Médio','Aplica com autonomia em casos comuns.'],['Difícil','Resolve problemas difíceis e explica a outras pessoas.'],['Avançado','Domina detalhes avançados e cria soluções novas.']];

/* ===== Pontes entre áreas (A e B são nomes de tópicos) ===== */
const BRN=[
['Cálculo vetorial no eletromagnetismo','Campos, fluxo e circulação são descritos com cálculo de várias variáveis.',['Cálculo III'],['Eletromagnetismo']],
['Álgebra do aprendizado','Vetores e matrizes são a base de como modelos guardam e transformam dados.',['Álgebra linear'],['Aprendizado de máquina']],
['Inferência e modelos preditivos','Probabilidade e estatística dizem quanto confiar no que um modelo aprendeu.',['Probabilidade','Estatística descritiva','Inferência estatística'],['Aprendizado de máquina']],
['Dinâmica de sistemas','Equações diferenciais descrevem como sinais e sistemas respondem no tempo.',['Sinais e sistemas'],['Equações diferenciais']],
['Controle de robôs','Controle faz o robô seguir o que foi planejado mesmo com ruído.',['Robótica','Mecatrônica'],['Sistemas de controle']],
['Robótica programável','Código transforma a mecânica em comportamento.',['Robótica','Mecatrônica'],['Python','Lógica de programação']],
['Química da vida','Moléculas, enzimas e reações explicam o funcionamento das células.',['Química geral','Química orgânica','Bioquímica'],['Biologia celular','Genética']],
['Genética e evolução','Variação genética é a matéria-prima da evolução.',['Genética'],['Evolução']],
['Estratigrafia e registro fóssil','As camadas de rocha ordenam no tempo os fósseis encontrados.',['Fósseis e fossilização'],['Estratigrafia']],
['Anatomia comparada','Comparar vertebrados mostra o que o corpo humano herdou.',['Evolução dos vertebrados'],['Anatomia humana']],
['Neurociência cognitiva','Liga processos mentais a circuitos do cérebro.',['Neurociência'],['Psicologia cognitiva']],
['Atenção e cérebro','Estuda como práticas de atenção se relacionam à atividade cerebral.',['Neurociência'],['Meditação','Mindfulness']],
['Fisiologia do treino','Como o corpo se adapta ao esforço e à nutrição.',['Calistenia','Musculação','Corrida'],['Fisiologia','Nutrição esportiva']],
['Plasticidade e coordenação','Treinar o lado não dominante mostra como a prática remodela o controle motor.',['Ambidestria','Coordenação motora'],['Neurociência']],
['Coordenação bilateral na música','Tocar exige que as duas mãos façam tarefas diferentes ao mesmo tempo.',['Ambidestria'],['Violão','Piano']],
['Macro e alocação de ativos','Juros, inflação e ciclos orientam como distribuir investimentos.',['Macroeconomia','Microeconomia'],['Investimentos']],
['Análise fundamentalista','Balanços e fluxo de caixa ajudam a estimar o valor de uma empresa.',['Análise de balanços','Contabilidade financeira'],['Investimentos','Mercado de capitais']],
['Finanças quantitativas','Estatística modela risco e retorno.',['Estatística descritiva','Probabilidade'],['Econometria','Investimentos']],
['Química na cozinha','Calor, emulsões e géis são química aplicada ao alimento.',['Gastronomia molecular'],['Química geral','Físico-química']],
['Fermentação e microbiologia','Leveduras e bactérias transformam o alimento.',['Fermentação'],['Microbiologia']],
['Persuasão e audiência','Falar bem inclui entender como as pessoas decidem em grupo.',['Oratória','Retórica'],['Psicologia social']],
['Design comportamental','Percepção e vieses cognitivos guiam o desenho de interfaces.',['UX/UI'],['Psicologia cognitiva']],
['Geometria do design e do 3D','Vetores e matrizes movem formas no espaço digital.',['Teoria das cores','Design gráfico','Modelagem 3D'],['Geometria analítica','Álgebra linear']],
['Lógica e computação','Lógica formal está na base de como programas raciocinam.',['Lógica formal'],['Programação','Lógica de programação']],
['Ética de IA','Pergunta o que modelos podem e devem fazer.',['Ética','Ética da IA'],['Aprendizado de máquina']],
['Estoicismo aplicado','Princípios filosóficos viram prática de calma e propósito.',['Estoicismo'],['Meditação','Propósito']],
['Linguagem e máquinas','Linguística guia como computadores processam texto.',['Processamento de linguagem natural'],['Linguística']],
['Cálculo da mecânica','Movimento é descrito com derivadas e integrais.',['Mecânica'],['Cálculo I']]
];

/* ===== Construção do índice ===== */
let ITEMS,DOMS,DOM,BYN,BR;
function build(custom,customAreas=[]){
 ITEMS={};DOMS=[];DOM={};BYN={};
 RAW.forEach(r=>{
  const d={id:r.id,k:'domain',n:r.n,sh:r.sh,c:r.c,cl:r.cl,f:r.f,rel:new Set(r.rel),dom:r.id,ch:[],areas:[],total:0,path:[r.n]};
  ITEMS[d.id]=d;DOM[d.id]=d;DOMS.push(d);
  r.a.forEach(([an,tl])=>{
   const a={id:d.id+'/'+slug(an),k:'area',n:an,dom:d.id,par:d.id,ch:[],path:[d.n,an]};
   ITEMS[a.id]=a;d.ch.push(a.id);d.areas.push(a.id);
   tl.split('|').forEach(tn=>{const t={id:a.id+'/'+slug(tn),k:'topic',n:tn,dom:d.id,par:a.id,ch:[],path:[d.n,an,tn]};ITEMS[t.id]=t;a.ch.push(t.id);d.total++});
  });
 });
 (customAreas||[]).forEach(c=>{const d=DOM[c.dom];if(d&&c.id===d.id+'/custom/'+slug(c.n)&&!ITEMS[c.id]){
  const a={id:c.id,k:'area',n:c.n,dom:d.id,par:d.id,ch:[],path:[d.n,c.n],custom:true,description:c.description||''};
  ITEMS[a.id]=a;d.ch.push(a.id);d.areas.push(a.id);
 }});
 (custom||[]).forEach(c=>{const a=ITEMS[c.par];if(a&&a.k==='area'&&!ITEMS[c.id]){const t={id:c.id,k:'topic',n:c.n,dom:a.dom,par:a.id,ch:[],path:[...a.path,c.n],custom:true,what:c.what||''};ITEMS[t.id]=t;a.ch.push(t.id);DOM[a.dom].total++}});
 DOMS.forEach(d=>d.rel.forEach(x=>DOM[x]&&DOM[x].rel.add(d.id)));
 Object.values(ITEMS).forEach(it=>{const k=norm(it.n);if(!(k in BYN))BYN[k]=it.id});
 BR=BRN.map(([n,d,A,B],i)=>({i,n,d,A:A.map(x=>BYN[norm(x)]).filter(Boolean),B:B.map(x=>BYN[norm(x)]).filter(Boolean)})).filter(b=>b.A.length&&b.B.length);
}

/* ===== Estado e persistência ===== */
const KEY='nexus-gamificado-v2';
const AVD={skin:1,hair:0,hc:0,eyes:0,outfit:'astronaut',acc:'none',aura:'none'};
const UI={tab:'perfil',edit:false,sort:'forte',dtab:'inv',pop:0};
const LIB={q:'',f:'all',min:0,open:{}};
const ST={known:['Já conheço','✓'],learning:['Estou desenvolvendo','◐'],goal:['Quero aprender','☆']};
let state,C;
let readOnlyShared=false,lastShareArtifact=null,shareLoadError='';
function demoRec(){const m={};[['Cálculo I','known',3],['Cálculo II','known',3],['Álgebra linear','known',2],['Geometria analítica','known',3],['Mecânica','known',3],['Lógica de programação','known',4],['Python','known',4],['Aprendizado de máquina','learning',1],['Probabilidade','learning',2],['Violão','learning',2],['Meditação','learning',2],['Cálculo III','goal',1],['Robótica','goal',1],['Sinais e sistemas','goal',1],['Neurociência','goal',1]].forEach(([n,s,l])=>{const id=BYN[norm(n)];if(id)m[id]={s,l,demo:1}});return m}
function defState(){return{v:2,profile:{name:'Explorador',av:{...AVD}},rec:demoRec(),notes:{},custom:[],customAreas:[],dis:[],seen:[],recent:[],quiz:{}}}
function load(){try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.v===2&&r.rec){r.profile=Object.assign({name:'Explorador'},r.profile);r.profile.av=Object.assign({...AVD},r.profile.av);return Object.assign({notes:{},custom:[],customAreas:[],dis:[],seen:[],recent:[],quiz:{}},r)}}catch(e){}return null}
function save(){if(readOnlyShared)return;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
const hasDemo=()=>Object.values(state.rec).some(r=>r.demo);

/* ===== Pontuação, maestria e pontes ===== */
const RANKS=[['Não explorado',0],['Iniciante',1],['Aprendiz',40],['Praticante',120],['Especialista',260],['Mestre',480]];
const rankOf=p=>{let r=RANKS[0];for(const x of RANKS)if(p>=x[1])r=x;return r[0]};
function side(ids){let b='none';for(const id of ids){const r=state.rec[id];if(!r)continue;if(r.s==='known')return'known';if(r.s==='learning')b='learning';else if(b==='none')b='goal'}return b}
function calc(){
 const pts={},mp={};DOMS.forEach(d=>{pts[d.id]=0;mp[d.id]=0});
 const cnt={known:0,learning:0,goal:0};let mapped=0,depth=0,maxl=0,items=0;const deep=new Set();
 for(const id in state.rec){const r=state.rec[id],it=ITEMS[id];if(!it)continue;mapped++;cnt[r.s]++;mp[it.dom]++;
  const p=r.s==='known'?20*r.l:r.s==='learning'?8*r.l:0;pts[it.dom]+=p;items+=p;if(r.s!=='goal')depth+=r.l;
  if(r.s==='known'){maxl=Math.max(maxl,r.l);if(r.l>=3)deep.add(it.dom)}}
 const bridges=BR.map(b=>{const sa=side(b.A),sb=side(b.B),ok=x=>x==='known'||x==='learning';
  let st='dim';if(sa==='known'&&sb==='known')st='lit';else if(ok(sa)&&ok(sb))st='pulse';else if(sa==='known'||sb==='known')st='almost';
  return Object.assign({},b,{sa,sb,st})});
 let lit=0;bridges.forEach(b=>{if(b.st==='lit'){lit++;new Set([...b.A,...b.B].map(x=>ITEMS[x].dom)).forEach(d=>pts[d]+=40)}});
 const level=Math.floor(mapped/5)+1;
 let baseDone=0;for(const k in G){const bs=G[k].base.filter(x=>x[1]==='f').map(x=>BYN[norm(x[0])]).filter(Boolean);if(bs.length&&bs.every(id=>state.rec[id]&&state.rec[id].s==='known'))baseDone++}
 const qz=Object.values(state.quiz||{}).map(x=>x&&x.levels?Object.values(x.levels):[x]);
 const qDone=qz.filter(levels=>levels.some(x=>x&&x.n>0)).length,qPerfect=qz.filter(levels=>levels.some(x=>x&&x.best>=x.n&&x.n>0)).length;
 return{qDone,qPerfect,pts,mp,cnt,mapped,depth,maxl,deep:deep.size,bridges,lit,level,prog:(mapped%5)*20,xp:items+40*lit,baseDone,domMapped:DOMS.filter(d=>mp[d.id]>0).length}}
function titleOf(){const t=DOMS.filter(d=>C.pts[d.id]>0).sort((a,b)=>C.pts[b.id]-C.pts[a.id]);
 if(!t.length)return'Explorador em início';if(t.length===1)return'Explorador de '+t[0].sh;return`Explorador de ${t[0].sh} e ${t[1].sh}`}

/* ===== Conquistas ===== */
const ACH=[
['first','Primeiro passo','Marque um conhecimento como “Já conheço”.',c=>c.cnt.known>=1],
['n5','Nível 2','Mapeie 5 conhecimentos.',c=>c.mapped>=5],
['n20','Cartógrafo','Mapeie 20 conhecimentos.',c=>c.mapped>=20],
['b1','Primeira ponte','Acenda uma ponte entre duas áreas.',c=>c.lit>=1],
['b5','Rede de pontes','Acenda 5 pontes.',c=>c.lit>=5],
['poly','Polímata','Tenha um item de nível 3 ou mais em 3 domínios.',c=>c.deep>=3],
['l5','Maestria','Chegue ao nível 5 em um conhecimento.',c=>c.maxl>=5],
['base','Fundamentos em dia','Conheça todos os fundamentos de uma trilha curada.',c=>c.baseDone>=1],
['goals','Rota traçada','Defina 3 objetivos.',c=>c.cnt.goal>=3],
['wide','Largo horizonte','Mapeie algo em 8 domínios.',c=>c.domMapped>=8],
['quiz1','Desafiante','Conclua um quiz de uma área.',c=>c.qDone>=1],
['quizp','Gabarito','Acerte todas as perguntas de um quiz.',c=>c.qPerfect>=1],
['quiz5','Estudioso','Conclua quizzes de 5 áreas.',c=>c.qDone>=5]];

/* ===== Recomendações (motor local, sempre com o motivo) ===== */
function recs(){
 const sc={};const add=(id,w,why)=>{const it=ITEMS[id];if(!it||it.k!=='topic'||state.rec[id]||state.dis.includes(id))return;const o=sc[id]||(sc[id]={id,s:0,w:0,why:''});o.s+=w;if(w>o.w){o.w=w;o.why=why}};
 for(const k in G){const tid=BYN[k],r=state.rec[tid];if(!r)continue;const g=G[k];
  g.base.forEach(([n,role])=>{if(role==='f')add(BYN[norm(n)],5,'Fundamento de '+ITEMS[tid].n)});
  if(r.s==='known')g.next.forEach(n=>add(BYN[norm(n)],4,'Próximo passo depois de '+ITEMS[tid].n))}
 C.bridges.filter(b=>b.st==='almost').forEach(b=>{const o=b.sa==='known'?b.B:b.A;const id=o.find(x=>!state.rec[x]);if(id)add(id,4,`Acende a ponte “${b.n}”`)});
 for(const id in state.rec){const r=state.rec[id],it=ITEMS[id];if(!it||r.s!=='known')continue;const sib=ITEMS[it.par].ch.find(x=>!state.rec[x]);if(sib)add(sib,2,'Mesma área de '+it.n)}
 DOMS.forEach(d=>{if(C.pts[d.id]<40)return;d.rel.forEach(rid=>{const R=DOM[rid];if(!R)return;const t=R.areas.flatMap(a=>ITEMS[a].ch).find(x=>!state.rec[x]);if(t)add(t,1,`${R.sh} se conecta a ${d.sh}`)})});
 const order=Object.keys(ITEMS);const list=Object.values(sc).sort((a,b)=>b.s-a.s||order.indexOf(a.id)-order.indexOf(b.id));
 const per={},out=[];for(const o of list){const d=ITEMS[o.id].dom;if((per[d]||0)>=2)continue;per[d]=(per[d]||0)+1;out.push(o);if(out.length>=5)break}return out}

/* ===== Avatar chibi em camadas (SVG) ===== */
const SKIN=['#f6d3b8','#e8b48f','#c98b63','#8d5a3b','#5b3a26'];
const HAIRC=['#2a2438','#6b4423','#c9a46b','#d04f7a','#4ce6ff','#55f3c8'];
const OUT={astronaut:['#e8eef9','#9fb0cc','Astronauta'],botanist:['#3f9d6b','#2a6b49','Botânico'],alchemist:['#7b4fd0','#4b2f8a','Alquimista'],cyber:['#1b2340','#0f1428','Cyber']};
const AURA={none:null,cyan:'#4ce6ff',mint:'#55f3c8',magenta:'#ec68ff',amber:'#ffd166'};
const HAIRN=['Curto','Longo','Coque','Espetado','Raspado'],EYEN=['Redondos','Sorridentes','Marcantes'];
const ACCN={none:'Nenhum',glasses:'Óculos',phones:'Fones',antenna:'Antena',laurel:'Louros'};
const AURN={none:'Nenhuma',cyan:'Ciano',mint:'Menta',magenta:'Magenta',amber:'Âmbar'};
function unl(kind,key){const p=C.pts,dp=(...i)=>i.reduce((s,x)=>s+p[x],0);
 if(kind==='outfit'){if(key==='botanist')return dp('earth','health')>=40?'':'Terra e Saúde: 40 pts';if(key==='alchemist')return p.natural>=40?'':'Ciências naturais: 40 pts';if(key==='cyber')return dp('digital','engineering')>=40?'':'Computação ou Engenharia: 40 pts'}
 if(kind==='acc'){if(key==='phones')return p.creative>=40?'':'Artes: 40 pts';if(key==='antenna')return C.mp.frontier>0?'':'Mapeie algo em Fronteiras';if(key==='laurel')return Math.max(...Object.values(p))>=120?'':'Praticante em um domínio'}
 if(kind==='aura'){if(key==='mint')return C.lit>=1?'':'Acenda uma ponte';if(key==='magenta')return C.level>=3?'':'Nível 3';if(key==='amber')return C.level>=5?'':'Nível 5'}
 return''}
function avatar(av,uid,still){
 const sk=SKIN[av.skin]||SKIN[1],hc=HAIRC[av.hc]||HAIRC[0],o=OUT[av.outfit]||OUT.astronaut,au=AURA[av.aura];
 let s=`<svg viewBox="0 0 120 140" role="img" aria-label="${esc(avLabel(av))}" xmlns="http://www.w3.org/2000/svg">`;
 if(au)s+=`<defs><radialGradient id="ag${uid}"><stop offset="0" stop-color="${au}" stop-opacity=".55"/><stop offset="1" stop-color="${au}" stop-opacity="0"/></radialGradient></defs><circle class="${still?'':'av-aura'}" cx="60" cy="72" r="58" fill="url(#ag${uid})"/>`;
 s+=`<g class="${still?'':'av-bob'}">`;
 s+=`<rect x="45" y="110" width="12" height="18" rx="5" fill="${o[1]}"/><rect x="63" y="110" width="12" height="18" rx="5" fill="${o[1]}"/><ellipse cx="51" cy="128" rx="9" ry="4" fill="#1a2238"/><ellipse cx="69" cy="128" rx="9" ry="4" fill="#1a2238"/>`;
 s+=`<rect x="40" y="84" width="40" height="34" rx="14" fill="${o[0]}"/><g class="${still?'':'av-arm av-arm-l'}"><ellipse cx="36" cy="100" rx="6" ry="11" fill="${o[0]}"/><circle cx="35" cy="110" r="5" fill="${sk}"/></g><g class="${still?'':'av-arm av-arm-r'}"><ellipse cx="84" cy="100" rx="6" ry="11" fill="${o[0]}"/><circle cx="85" cy="110" r="5" fill="${sk}"/></g>`;
 if(av.outfit==='astronaut')s+=`<rect x="52" y="92" width="16" height="12" rx="3" fill="#4ce6ff"/><ellipse cx="60" cy="86" rx="14" ry="4" fill="#9fb0cc"/>`;
 if(av.outfit==='botanist')s+=`<path d="M60 108C52 100 54 92 62 90C68 98 66 104 60 108Z" fill="#c6f7d8"/>`;
 if(av.outfit==='alchemist')s+=`<rect x="57" y="92" width="6" height="6" fill="#d9c7ff"/><circle cx="60" cy="104" r="6" fill="#ec68ff"/>`;
 if(av.outfit==='cyber')s+=`<path d="M44 96H76M60 88V114" stroke="#4ce6ff" stroke-width="2" fill="none"/>`;
 s+=`<g class="${still?'':'av-head'}">`;
 if(av.hair===1)s+=`<path d="M24 52C22 20 98 20 96 52L100 96C90 100 84 90 84 70L36 70C36 90 30 100 20 96Z" fill="${hc}"/>`;
 s+=`<circle cx="27" cy="58" r="6" fill="${sk}"/><circle cx="93" cy="58" r="6" fill="${sk}"/><ellipse cx="60" cy="56" rx="34" ry="31" fill="${sk}"/>`;
 const cap='M24 58C20 12 100 12 96 58C94 48 88 42 80 41C72 49 64 45 60 43C55 46 46 50 39 41C31 43 26 50 24 58Z';
 const hp=[cap,cap,cap,'M24 58L25 32L37 40L41 18L53 33L61 12L70 33L82 18L84 40L96 32L96 58C93 48 87 42 79 41C71 49 63 45 60 43C55 46 46 50 39 41C31 43 26 50 24 58Z','M26 54C24 22 96 22 94 54C88 44 76 40 60 40C44 40 32 44 26 54Z'][av.hair]||'';
 s+=`<path d="${hp}" fill="${hc}"${av.hair===4?' opacity=".7"':''}/>`;
 if(av.hair===2)s+=`<circle cx="60" cy="16" r="11" fill="${hc}"/>`;
 s+=`<g class="${still?'':'av-eyes'}">`;
 if(av.eyes===1)s+=`<path d="M41 60Q47 52 53 60M67 60Q73 52 79 60" stroke="#1a1630" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 else{const ry=av.eyes===2?5:7;s+=`<ellipse cx="47" cy="60" rx="5.2" ry="${ry}" fill="#1a1630"/><ellipse cx="73" cy="60" rx="5.2" ry="${ry}" fill="#1a1630"/><circle cx="49" cy="57" r="1.8" fill="#fff"/><circle cx="75" cy="57" r="1.8" fill="#fff"/>`;if(av.eyes===2)s+=`<path d="M40 50L53 53M80 50L67 53" stroke="#1a1630" stroke-width="2.4" stroke-linecap="round"/>`}
 s+=`</g><circle cx="38" cy="68" r="4.5" fill="#ff8aa0" opacity=".45"/><circle cx="82" cy="68" r="4.5" fill="#ff8aa0" opacity=".45"/><path d="M54 70Q60 76 66 70" stroke="#1a1630" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 if(av.acc==='glasses')s+=`<g stroke="#4ce6ff" stroke-width="2.4" fill="rgba(76,230,255,.12)"><circle cx="47" cy="60" r="10"/><circle cx="73" cy="60" r="10"/><path d="M57 60H63"/></g>`;
 if(av.acc==='phones')s+=`<path d="M27 56C26 14 94 14 93 56" stroke="#ec68ff" stroke-width="5" fill="none"/><rect x="21" y="52" width="10" height="16" rx="4" fill="#ec68ff"/><rect x="89" y="52" width="10" height="16" rx="4" fill="#ec68ff"/>`;
 if(av.acc==='antenna')s+=`<path d="M60 26V8" stroke="#9fb0cc" stroke-width="3"/><circle cx="60" cy="7" r="4.5" fill="#ec68ff"/>`;
 if(av.acc==='laurel')s+=`<path d="M30 40C34 28 44 24 52 26M90 40C86 28 76 24 68 26" stroke="#55f3c8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 return s+'</g></g></svg>'}
function avLabel(av){return`Avatar chibi, roupa de ${(OUT[av.outfit]||OUT.astronaut)[2].toLowerCase()}, ${HAIRN[av.hair]?HAIRN[av.hair].toLowerCase():''}, aura ${(AURN[av.aura]||'nenhuma').toLowerCase()}`}

/* ===== Alterações de estado ===== */
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;$('#toasts').appendChild(t);setTimeout(()=>t.remove(),3200)}
function commit(){
 const old=C;C=calc();
 if(C.level>old.level){toast(`Nível ${C.level}! Seu personagem evoluiu.`);UI.pop=1}
 old.bridges.forEach((b,i)=>{if(b.st!=='lit'&&C.bridges[i].st==='lit')toast('Ponte acesa: '+b.n)});
 ACH.forEach(a=>{if(a[3](C)&&!state.seen.includes(a[0])){state.seen.push(a[0]);if(!hasDemo())toast('Conquista: '+a[1])}});
 save();render()}
function setRec(id,s,l){const r=state.rec[id];if(!s){delete state.rec[id]}else{state.rec[id]={s,l:l||(r?r.l:1)||1}}commit()}
function touchRecent(id){state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,6);save()}

/* ===== Telas: HUD, Perfil, Biblioteca ===== */
const TABN={perfil:'Perfil',biblioteca:'Biblioteca',mapa:'Mapa'};
const pillH=r=>r?`<span class="pill s-${r.s}">${ST[r.s][1]} ${ST[r.s][0]}</span>`:'';
const pipsH=r=>r&&r.s!=='goal'?`<span class="pips s-${r.s}" title="Nível ${r.l} de 5">${[1,2,3,4,5].map(i=>`<i class="${i<=r.l?'on':''}"></i>`).join('')}</span>`:'';
function renderHUD(){
 $('#hud').innerHTML=`<div class="wrap hudin"><span class="brand"><i></i>NEXUS</span>
 <nav class="tabs" aria-label="Seções">${Object.keys(TABN).map(t=>`<button class="tab" data-act="tab" data-id="${t}"${UI.tab===t?' aria-current="page"':''}>${TABN[t]}</button>`).join('')}</nav>
 <span class="chip mono" title="Nível de exploração e XP total">Nv ${C.level} · ${C.xp} XP</span>
 <button class="btn sm" data-act="cmd" aria-label="Buscar no atlas">Buscar <kbd>Ctrl K</kbd></button>
 ${readOnlyShared?'':`<button class="avbtn${UI.pop?' pop':''}" data-act="avatar" aria-label="Editar avatar">${avatar(state.profile.av,'h',true)}</button>`}</div><div class="hudbar"><i id="sbar"></i></div>`;
 scrollBar()}
function scrollBar(){const b=$('#sbar');if(!b)return;const h=document.documentElement,m=h.scrollHeight-h.clientHeight;b.style.width=(m>0?Math.min(100,h.scrollTop/m*100):0)+'%'}

function radar(){
 const cx=175,cy=160,R=100,n=DOMS.length,pt=(i,r)=>{const a=-Math.PI/2+2*Math.PI*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]};
 let s=`<svg viewBox="0 0 350 320" role="img" aria-label="Radar de maestria nos 16 domínios" style="width:100%;max-width:440px;margin:auto;display:block">`;
 [.25,.5,.75,1].forEach(f=>{s+=`<polygon points="${DOMS.map((_,i)=>pt(i,R*f).join(',')).join(' ')}" fill="none" stroke="#1f2d49"/>`});
 DOMS.forEach((d,i)=>{const [x,y]=pt(i,R);s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#1a2740"/>`});
 const v=d=>R*Math.max(.03,Math.min(1,C.pts[d.id]/480));
 s+=`<polygon points="${DOMS.map((d,i)=>pt(i,v(d)).join(',')).join(' ')}" fill="rgba(76,230,255,.22)" stroke="#4ce6ff" stroke-width="2"/>`;
 DOMS.forEach((d,i)=>{const [x,y]=pt(i,v(d)),[lx,ly]=pt(i,R+14),c=Math.cos(-Math.PI/2+2*Math.PI*i/n);
  s+=`<circle cx="${x}" cy="${y}" r="3.5" fill="${d.c}"/><text x="${lx}" y="${ly}" font-size="10" fill="#93a3bf" text-anchor="${c>.25?'start':c<-.25?'end':'middle'}" dominant-baseline="middle">${esc(d.sh)}</text>`});
 return s+'</svg>'}

function renderPerfil(){
 const p=state.profile,cnt=C.cnt,tot=C.bridges.length;
 const attrs=[...DOMS].sort((a,b)=>UI.sort==='az'?a.sh.localeCompare(b.sh):UI.sort==='lacuna'?C.pts[a.id]-C.pts[b.id]:C.pts[b.id]-C.pts[a.id]);
 const R=recs(),goals=Object.keys(state.rec).filter(id=>state.rec[id].s==='goal'&&ITEMS[id]);
 const order={lit:0,pulse:1,almost:2,dim:3},br=C.bridges.filter(b=>b.st!=='dim').sort((a,b)=>order[a.st]-order[b.st]);
 const brL={lit:'acesa',pulse:'pulsando',almost:'quase'};
	 $('#v-perfil').innerHTML=`
	 ${hasDemo()?`<div class="banner row between"><span>Este é um perfil de exemplo. Os dados servem só para mostrar como o atlas funciona.</span><button class="btn sm" data-act="demoClear">Apagar exemplo e começar o meu</button></div>`:''}
	 ${readOnlyShared?`<div class="banner share-notice row between"><span>${esc(shareLoadError||'Você está vendo um snapshot compartilhado, em modo somente leitura.')}</span><span class="row" style="gap:8px">${shareLoadError?'':'<button class="btn sm pri" data-act="importShared">Salvar como meu perfil</button>'}<button class="btn sm" data-act="exitShared">Voltar ao meu perfil</button></span></div>`:''}
	 <div class="card hero"><div class="av${UI.pop?' pop':''}">${avatar(p.av,'p')}</div><div class="grid" style="gap:10px;min-width:0">
	  <div class="eyebrow">Ficha do personagem</div>
	  ${UI.edit?`<label class="sr" for="pname">Nome</label><input type="text" id="pname" maxlength="30" value="${esc(p.name)}" data-in="name">`:`<h1>${esc(p.name||'Explorador')}</h1>`}
	  <div class="mut">${esc(titleOf())}</div>
	  <div><div class="row between mono" style="font-size:.8rem"><span>Nível ${C.level}</span><span>${C.mapped%5} de 5 para o nível ${C.level+1}</span></div><div class="bar" role="progressbar" aria-valuenow="${C.prog}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso para o próximo nível"><i style="width:${C.prog}%"></i></div></div>
	  <div class="row">${readOnlyShared?'':`<button class="btn sm" data-act="avatar">Editar avatar</button><button class="btn sm" data-act="editName">${UI.edit?'Concluir':'Editar nome'}</button><button class="btn sm" data-act="tab" data-id="biblioteca">Mapear conhecimentos</button>`}<button class="btn sm pri" data-act="shareStatus">Compartilhar status</button><button class="btn sm" data-act="saveShare">Salvar perfil para compartilhar</button>${readOnlyShared?'':'<button class="btn sm" data-act="import">Importar perfil</button>'}</div>
	  <span class="mut" style="font-size:.76rem">Quem tiver o link pode ver seu nome, avatar e status (anotações privadas nunca são enviadas).</span></div></div>
 <div class="grid g3" style="margin:14px 0"><div class="card stat"><span class="mut">XP total</span><b>${C.xp}</b><span class="mut" style="font-size:.8rem">Maestria dos itens + 40 por ponte acesa</span></div>
  <div class="card stat"><span class="mut">Mapeados</span><b>${C.mapped}</b><span class="mut" style="font-size:.8rem">${cnt.known} conheço · ${cnt.learning} desenvolvendo · ${cnt.goal} quero</span></div>
  <div class="card stat"><span class="mut">Pontes acesas</span><b>${C.lit}<small class="mut"> / ${tot}</small></b><span class="mut" style="font-size:.8rem">Profundidade somada: ${C.depth}</span></div></div>
 <div class="grid g2" style="margin-bottom:14px"><section class="card" aria-labelledby="hA"><div class="row between"><h2 id="hA">Atributos por domínio</h2>
  <div class="seg" role="group" aria-label="Ordenar">${[['forte','Mais forte'],['lacuna','Maior lacuna'],['az','A–Z']].map(([k,t])=>`<button data-act="sort" data-id="${k}" aria-pressed="${UI.sort===k}">${t}</button>`).join('')}</div></div>${radar()}</section>
  <div class="grid" style="align-content:start;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))">${attrs.map(d=>`<button class="card attr" style="--dc:${d.c}" data-act="libTo" data-id="${d.id}"><span class="row between"><b style="font-family:var(--fd)">${esc(d.sh)}</b><span class="rank">${rankOf(C.pts[d.id])}</span></span><div class="bar" style="--bc:${d.c}"><i style="width:${Math.min(100,C.pts[d.id]/4.8)}%"></i></div><span class="mut mono" style="font-size:.74rem">${C.mp[d.id]}/${d.total} mapeados · ${C.pts[d.id]} pts</span></button>`).join('')}</div></div>
 <section aria-labelledby="hR" style="margin-bottom:14px"><h2 id="hR" style="margin-bottom:10px">Próximos passos</h2>
 ${R.length?`<div class="grid g2">${R.map(o=>{const it=ITEMS[o.id];return`<div class="card rec" style="--dc:${DOM[it.dom].c}"><div><b>${esc(it.n)}</b><div class="mut" style="font-size:.82rem">${esc(it.path.slice(0,2).join(' › '))}</div></div><div class="mut" style="font-size:.9rem">${esc(o.why)}</div><div class="row"><button class="btn sm pri" data-act="goal" data-id="${o.id}">Quero aprender</button><button class="btn sm" data-act="open" data-id="${o.id}">Ver</button><button class="btn sm" data-act="dis" data-id="${o.id}">Dispensar</button></div></div>`}).join('')}</div>`:`<div class="card mut">Marque o que você já conhece na Biblioteca. Com alguns itens mapeados, o Nexus sugere os próximos passos e explica o motivo de cada um.</div>`}</section>
 <div class="grid g2" style="margin-bottom:14px"><section class="card" aria-labelledby="hM"><h2 id="hM" style="margin-bottom:10px">Missões</h2>
  ${goals.length?goals.map(id=>{const it=ITEMS[id],g=G[Object.keys(G).find(k=>BYN[k]===id)||''],fs=g?g.base.filter(x=>x[1]==='f').map(x=>BYN[norm(x[0])]).filter(Boolean):[],dn=fs.filter(x=>state.rec[x]&&state.rec[x].s==='known').length;
   return`<button class="topic" data-act="open" data-id="${id}"><span>${esc(it.n)}<span class="mut" style="font-size:.78rem"> · ${esc(it.path[1])}</span></span><span class="mono mut" style="font-size:.76rem">${fs.length?`fundamentos ${dn}/${fs.length}`:'☆ objetivo'}</span></button>`}).join(''):'<p class="mut">Os conhecimentos marcados como “Quero aprender” viram missões aqui.</p>'}</section>
  <section class="card" aria-labelledby="hP"><h2 id="hP" style="margin-bottom:10px">Pontes entre áreas</h2>
  ${br.length?br.map(b=>`<button class="bchip ${b.st}" data-act="bridge" data-id="${b.i}">◆ ${esc(b.n)} <span class="mono" style="font-size:.7rem">${brL[b.st]}</span></button>`).join(''):'<p class="mut">Uma ponte acende quando você conhece os dois lados dela.</p>'}</section></div>
 <section aria-labelledby="hC"><h2 id="hC" style="margin-bottom:10px">Conquistas <span class="mut mono" style="font-size:.8rem">${ACH.filter(a=>a[3](C)).length}/${ACH.length}</span></h2><div class="grid g2">${ACH.map(a=>{const on=a[3](C);return`<div class="ach${on?' on':''}"><span class="ic">${on?'✓':'·'}</span><span><b>${a[1]}</b><br><span class="mut" style="font-size:.85rem">${a[2]}</span></span></div>`}).join('')}</div></section>`}

function renderBiblioteca(){
 const act=LIB.q||LIB.f!=='all'||LIB.min>0,q=norm(LIB.q);
 const ok=id=>{const it=ITEMS[id],r=state.rec[id];if(q&&!norm(it.n).includes(q))return false;if(LIB.f==='none'&&r)return false;if(['known','learning','goal'].includes(LIB.f)&&(!r||r.s!==LIB.f))return false;if(LIB.min>0&&(!r||r.s==='goal'||r.l<LIB.min))return false;return true};
 const F=[['all','Todos'],['known','Já conheço'],['learning','Desenvolvendo'],['goal','Quero aprender'],['none','Sem estado (lacunas)']];
 const shelf=d=>{
  const areas=d.areas.map(a=>({a:ITEMS[a],m:ITEMS[a].ch.filter(ok)})).filter(x=>!act||x.m.length);
  if(act&&!areas.length)return'';
  const open=act||LIB.open[d.id];
  let b='';
  if(open)b=`<div class="shelfb">${areas.map(({a,m})=>{const ao=act||LIB.open[a.id],mp=a.ch.filter(x=>state.rec[x]).length;
   return`<div class="area" data-id="${a.id}"><button class="ah" data-act="togArea" data-id="${a.id}" aria-expanded="${!!ao}"><span>${ao?'▾':'▸'} ${esc(a.n)}</span><span class="mono mut" style="font-size:.76rem">${mp}/${a.ch.length}</span></button>
   ${ao?`<div>${(act?m:a.ch).map(id=>{const r=state.rec[id];return`<button class="topic" data-act="open" data-id="${id}"><span>${esc(ITEMS[id].n)}</span><span class="row" style="gap:8px">${pipsH(r)}${pillH(r)}</span></button>`}).join('')}
   <form class="addf" data-form="add" data-area="${a.id}"><input type="text" maxlength="50" aria-label="Novo conhecimento em ${esc(a.n)}" placeholder="Adicionar conhecimento"><button class="btn sm">Adicionar</button><button type="button" class="btn sm" data-act="disc" data-id="${a.id}">Descobrir</button></form></div>`:''}</div>`}).join('')}</div>`;
  const mp=C.mp[d.id];
  return`<section class="card shelf" style="--dc:${d.c}" data-id="${d.id}"><button class="sh" data-act="togDom" data-id="${d.id}" aria-expanded="${!!open}"><span class="sw"></span><span><b style="font-family:var(--fd)">${esc(d.n)}</b><span class="mut" style="display:block;font-size:.82rem">${esc(d.f[0])}</span></span><span class="mono mut" style="font-size:.78rem">${mp}/${d.total}</span></button>${b}</section>`};
 const rc=state.recent.filter(id=>ITEMS[id]).slice(0,5);
 $('#v-biblioteca').innerHTML=`<div class="eyebrow">Biblioteca de conhecimento</div><div class="row between" style="margin-bottom:12px"><h2 style="margin:4px 0 0">Um domínio por estante</h2><button class="btn pri" data-act="disc" data-id="">Descobrir conhecimentos</button></div>
 <div class="filters"><div style="flex:1 1 220px"><label class="sr" for="q">Buscar na biblioteca</label><input type="search" id="q" placeholder="Buscar tópico" value="${esc(LIB.q)}" data-in="q"></div>
 ${F.map(([k,t])=>`<button class="fchip" data-act="libf" data-id="${k}" aria-pressed="${LIB.f===k}">${t}</button>`).join('')}
 <label class="sr" for="mn">Nível mínimo</label><select id="mn" data-in="min" style="width:auto"><option value="0">Qualquer nível</option>${[1,2,3,4,5].map(i=>`<option value="${i}"${LIB.min===i?' selected':''}>Nível ${i}+</option>`).join('')}</select></div>
 ${rc.length&&!act?`<div class="row" style="margin-bottom:12px"><span class="mut">Continuar de onde parei:</span>${rc.map(id=>`<button class="bchip" data-act="open" data-id="${id}">${esc(ITEMS[id].n)}</button>`).join('')}</div>`:''}
 ${DOMS.map(shelf).join('')||'<p class="mut">Nada encontrado com esses filtros.</p>'}`}

/* ===== Descobrir conhecimentos (catálogo local, sem rede) ===== */
const SUG={
'Idiomas':'Latim|Grego antigo|Árabe|Hebraico|Japonês|Mandarim|Cantonês|Coreano|Hindi|Alemão|Francês|Italiano|Espanhol|Inglês|Sueco|Norueguês|Dinamarquês|Holandês|Polonês|Russo|Ucraniano|Turco|Persa|Swahili|Vietnamita|Tailandês|Libras|ASL|Esperanto|Guarani|Tupi antigo|Iorubá',
'Matemática':'Teoria dos números|Topologia|Análise real|Análise complexa|Equações diferenciais|Geometria diferencial|Álgebra abstrata|Teoria dos grafos|Combinatória|Otimização|Cálculo de variações',
'Estatística e probabilidade':'Inferência bayesiana|Séries temporais|Processos estocásticos|Teste de hipóteses|Regressão|Amostragem|Estatística não paramétrica|Cadeias de Markov',
'Física':'Mecânica clássica|Eletromagnetismo|Termodinâmica|Relatividade restrita|Relatividade geral|Física estatística|Óptica|Física de partículas|Física nuclear|Fluidos',
'Química':'Química orgânica|Química inorgânica|Físico-química|Eletroquímica|Bioquímica|Química analítica|Polímeros|Cinética química',
'Biologia':'Genética|Evolução|Microbiologia|Biologia celular|Neurociência|Etologia',
'Astronomia':'Cosmologia|Astrofísica estelar|Exoplanetas|Observação do céu|Mecânica orbital|Buracos negros',
'Programação':'Python|JavaScript|TypeScript|Rust|Go|C|C++|Java|Kotlin|SQL|Haskell|Estruturas de dados|Algoritmos|Programação funcional|Testes automatizados|Git|Linux e shell|Compiladores',
'Inteligência artificial':'Aprendizado supervisionado|Redes neurais|Aprendizado por reforço|Processamento de linguagem natural|Visão computacional|Modelos de linguagem|Engenharia de prompts|Ética em IA|Sistemas de recomendação',
'Sistemas e redes':'Redes de computadores|Sistemas operacionais|Segurança da informação|Criptografia|Computação em nuvem|Bancos de dados|Sistemas distribuídos|Docker|Kubernetes',
'Interfaces e produto':'Design de interação|Pesquisa com usuários|Prototipação|Acessibilidade|Gestão de produto|Design de jogos',
'Eletrônica e elétrica':'Circuitos analógicos|Eletrônica digital|Microcontroladores|Arduino|Raspberry Pi|Sistemas embarcados|Eletrônica de potência|Processamento de sinais',
'Automação':'Robótica móvel|Controle PID|CLPs|Visão para robôs|ROS|Drones|Impressão 3D',
'Filosofia':'Estoicismo|Epistemologia|Metafísica|Filosofia da mente|Filosofia política|Existencialismo|Lógica filosófica|Filosofia da ciência|Filosofia oriental|Estética',
'História':'História antiga|História medieval|História do Brasil|História da ciência|Segunda Guerra Mundial|Revolução Industrial|História da arte|Arqueologia|Historiografia',
'Sociedade e cultura':'Antropologia|Sociologia|Mitologia|Geopolítica|Estudos de religião|Linguística|Folclore brasileiro',
'Direito e política':'Direito constitucional|Direito civil|Direito digital|Ciência política|Relações internacionais|Direitos humanos|LGPD',
'Economia':'Microeconomia|Macroeconomia|Economia comportamental|Teoria dos jogos|Economia brasileira|História do pensamento econômico',
'Finanças':'Investimentos|Renda fixa|Ações|Fundos imobiliários|Planejamento financeiro|Matemática financeira|Previdência|Educação tributária',
'Negócios':'Empreendedorismo|Marketing|Vendas|Gestão de projetos|Liderança|Negociação|Estratégia|Operações',
'Escrita':'Redação criativa|Roteiro|Poesia|Escrita técnica|Copywriting|Jornalismo|Ficção científica|Revisão de texto',
'Fala e persuasão':'Oratória|Debate|Storytelling|Comunicação não violenta|Retórica|Apresentações',
'Música':'Violão|Piano|Teoria musical|Canto|Bateria|Produção musical|Composição|Percepção musical|Harmonia|Violino|Improvisação',
'Design':'Tipografia|Teoria das cores|Design gráfico|Identidade visual|Design editorial|Motion design|Design de interface|Ilustração digital',
'Artes visuais':'Desenho|Pintura a óleo|Aquarela|Fotografia|Edição de vídeo|Escultura|Perspectiva|Anatomia artística|Cerâmica|Gravura',
'Arquitetura':'História da arquitetura|Urbanismo|Paisagismo|Modelagem 3D|Arquitetura sustentável',
'Culinária':'Panificação|Confeitaria|Fermentação|Cozinha brasileira|Cozinha japonesa|Cozinha italiana|Churrasco|Culinária vegetariana|Técnicas de faca|Café|Cervejas artesanais',
'Casa e jardim':'Marcenaria|Elétrica residencial|Hidráulica básica|Horta|Jardinagem|Reparos domésticos|Costura|Bonsai',
'Sobrevivência':'Primeiros socorros|Orientação e navegação|Acampamento|Pesca|Nós e cordas|Ervas comestíveis|Radioamadorismo',
'Condicionamento':'Musculação|Corrida|Calistenia|Mobilidade|Yoga|Natação|Ciclismo|Alongamento',
'Artes do movimento':'Capoeira|Jiu-jitsu|Judô|Karatê|Muay thai|Boxe|Tai chi|Dança de salão|Ballet|Hip hop|Parkour|Esgrima|Tiro com arco|Skate|Escalada',
'Psicologia':'Psicologia cognitiva|Psicologia social|Psicologia do desenvolvimento|Terapia cognitivo-comportamental|Psicanálise|Neuropsicologia|Psicologia positiva',
'Aprendizagem':'Memorização|Repetição espaçada|Leitura dinâmica|Método Feynman|Anotações|Foco e atenção|Aprender a aprender',
'Emoções':'Inteligência emocional|Gestão do estresse|Empatia|Resiliência|Hábitos|Procrastinação',
'Práticas contemplativas':'Meditação|Mindfulness|Respiração|Yoga nidra|Zazen|Oração contemplativa',
'Tradições e sentido':'Budismo|Taoismo|Cristianismo|Islamismo|Judaísmo|Hinduísmo|Religiões afro-brasileiras|Mitologia comparada',
'Medicina':'Semiologia|Farmacologia|Patologia|Epidemiologia|Medicina preventiva|Primeiros socorros avançados',
'Nutrição':'Macronutrientes|Dietas|Nutrição esportiva|Leitura de rótulos|Microbiota',
'Pesquisa':'Metodologia científica|Revisão de literatura|Escrita acadêmica|Análise de dados|Normas ABNT|Ferramentas de citação',
'Divulgação':'Podcast|Vídeo educativo|Newsletter|Redes sociais|Jornalismo científico',
'Pedagogia':'Didática|Ensino de idiomas|Educação inclusiva|Design instrucional|Gamificação',
'Geologia':'Mineralogia|Tectônica de placas|Vulcanologia|Hidrogeologia',
'Ecologia':'Ecologia de populações|Conservação|Agroecologia|Mudanças climáticas|Permacultura',
'Tradução e semiótica':'Tradução literária|Legendagem|Semiótica|Interpretação|Terminologia',
'Veículos e pilotagem':'Dirigir moto|Pilotar avião|Pilotar helicóptero|Pilotar planador|Pilotar drone|Andar de patinete e patins|Pedalar em ciclovias e trilhas (mountain bike)|Navegar de barco a motor|Velejar|Pilotar jet ski|Dirigir caminhão|Dirigir ônibus|Conduzir trem|Andar a cavalo|Dirigir em estrada e à noite|Dirigir câmbio manual|Mecânica básica de veículos|Manutenção de bicicleta|Habilitação náutica (Arrais)|Meteorologia para pilotos|Navegação aérea|Primeiros socorros no trânsito',
'Costura e alfaiataria':'Bordado|Crochê|Tricô|Moulage|Camisaria|Reforma de roupas|Patchwork|Aplicar zíper e botões|Costura de bainhas|Escolha de tecidos|Modelagem de vestuário|Alfaiataria masculina|Corte de terno|Fashion sustentável|Customização de roupas',
'Fluidos e aerodinâmica':'Escoamento laminar e turbulento|Equação de Bernoulli|Sustentação e arrasto|Perfis de asa|Túnel de vento|Dinâmica dos fluidos computacional|Hidrostática|Hidráulica de tubulações|Número de Reynolds|Hidrodinâmica naval|Aerodinâmica de foguetes|Aerodinâmica na bicicleta e no automobilismo',
'Radiação':'Espectro eletromagnético|Decaimento radioativo|Radiação alfa, beta e gama|Dosimetria|Radiologia médica|Radioterapia|Energia nuclear|Radiação cósmica|Radiação UV e proteção solar|Radiação de corpo negro',
'Farmácia':'Farmacocinética|Farmacodinâmica|Manipulação de fórmulas|Fitoterapia|Genéricos e similares|Controle de qualidade de medicamentos|Atenção farmacêutica|Vias de administração|Toxicologia|Cosmetologia',
'Enfermagem':'Higienização das mãos|Aferição de pressão arterial|Curativos|Injeções e vias de administração|Suporte básico de vida|Cuidados ao paciente acamado|Saúde da mulher e da criança|Enfermagem em saúde mental|Ética em enfermagem|Registro e prontuário',
'Sistema judiciário':'Direito processual|Tribunais superiores|Júri popular|Ministério Público|Defensoria Pública|Direito penal|Direito do trabalho|Direito internacional privado|Tribunal Penal Internacional|Corte Internacional de Justiça|Corte Interamericana de Direitos Humanos|Arbitragem|Tratados internacionais|Direito comparado',
'Gramática':'Classes de palavras|Verbos e tempos verbais|Crase|Regência verbal|Colocação pronominal|Vozes verbais|Orações subordinadas|Figuras de linguagem|Gramática do inglês|Gramática do espanhol|Gramática do francês|Gramática do alemão|Vocabulário avançado|Pronúncia e fonética|Etimologia|Falsos cognatos',
'Literatura':'Romantismo|Realismo e Naturalismo|Modernismo brasileiro|Barroco|Machado de Assis|Clarice Lispector|Guimarães Rosa|Fernando Pessoa|Camões|Shakespeare|Dante e a Divina Comédia|Cervantes|Literatura russa|Literatura latino-americana|Literatura africana de língua portuguesa|Literatura clássica greco-romana|Crônica e conto|Análise de obras'};
const DISC={aid:'',q:'',sel:new Map(),as:'goal',topic:'',manualAid:false};
function poolAll(){const m=[];for(const id in ITEMS){const it=ITEMS[id];if(it.k==='area')m.push({n:it.n,aid:id,dom:it.dom})}return m}
const AREA_HINTS={
 'Matemática':'equação|cálculo|álgebra|geometria|número|estatística|probabilidade|teorema',
 'Física':'força|energia|movimento|luz|onda|termodinâmica|eletromagnetismo',
 'Química':'molécula|reação química|elemento químico|substância|laboratório químico',
 'Biologia':'célula|gene|organismo|espécie|evolução|microbio|planta|animal',
 'Astronomia':'planeta|estrela|galáxia|universo|órbita|telescópio',
 'Geologia':'rocha|mineral|vulcão|tectônica|solo|terremoto',
 'Ecologia':'ecossistema|biodiversidade|conservação|habitat|espécie invasora',
 'Programação':'código|software|linguagem de programação|algoritmo|aplicativo|desenvolvimento web',
 'Sistemas e redes':'servidor|rede|internet|banco de dados|nuvem|cibersegurança|sistema operacional',
 'Inteligência artificial':'inteligência artificial|modelo de linguagem|aprendizado de máquina|rede neural',
 'Finanças':'investimento|orçamento|juros|ações|renda fixa|imposto|aposentadoria',
 'Culinária':'receita|cozinha|panificação|fermentação|alimento|confeitaria',
 'Idiomas':'idioma|língua|vocabulário|pronúncia|gramática|tradução',
 'Música':'instrumento musical|harmonia|melodia|ritmo|composição musical',
 'Design':'tipografia|interface|identidade visual|cores|design gráfico',
 'Psicologia':'emoção|memória|comportamento|atenção|cognição|autoconhecimento',
 'Condicionamento':'treino|exercício físico|corrida|musculação|mobilidade|alongamento'
};
function classifyArea(name){
 const text=norm(name);if(!text)return null;
 const areas=poolAll();
 for(const a of areas){if(norm(a.n)===text)return a.aid}
 const known=Object.values(ITEMS).find(it=>it.k==='topic'&&norm(it.n)===text);if(known)return known.par;
 for(const a of areas){if((SUG[a.n]||'').split('|').some(n=>norm(n)===text))return a.aid}
 const hints=Object.entries(AREA_HINTS).find(([,words])=>words.split('|').some(w=>text.includes(norm(w))));
 if(hints){const a=areas.find(x=>x.n===hints[0]);if(a)return a.aid}
 let best=null,score=0;
 const words=text.split(/\s+/).filter(w=>w.length>3);
 areas.forEach(a=>{
  const hay=new Set(norm([a.n,ITEMS[a.aid].n,SUG[a.n]||''].join(' ')).split(/\s+/));
  const n=words.filter(w=>hay.has(w)).length;
  if(n>score){best=a.aid;score=n}
 });
 return score>=2?best:null;
}
function discPool(aid){
 const out=[],areas=poolAll().filter(a=>!aid||a.aid===aid);
 areas.forEach(a=>{const s=SUG[a.n];if(!s)return;s.split('|').forEach(n=>out.push({n,aid:a.aid}))});return out}
function openDisc(aid){DISC.aid=aid||'';DISC.q='';DISC.sel=new Map();DISC.as='goal';DISC.topic='';DISC.manualAid=!!aid;
 const d=$('#disc'),ar=poolAll(),g={},domain=DISC.aid&&ITEMS[DISC.aid]?ITEMS[DISC.aid].dom:DOMS[0].id;ar.forEach(a=>{(g[a.dom]=g[a.dom]||[]).push(a)});
 const opt=Object.keys(g).map(k=>`<optgroup label="${esc(DOM[k].n)}">${g[k].map(a=>`<option value="${a.aid}"${a.aid===DISC.aid?' selected':''}>${esc(a.n)}</option>`).join('')}</optgroup>`).join('');
 d.innerHTML=`<div class="dh"><h2 id="discT">Descobrir conhecimentos</h2><button class="btn sm" data-act="close" aria-label="Fechar">✕</button></div>
 <div class="db"><p class="mut" style="margin:0">As sugestões são calculadas localmente, sem IA externa ou chave. Confira a área sugerida, ajuste se preciso e marque só o que interessa.</p>
 <label for="dtopic">Encontrar o lugar certo para um conhecimento</label><input id="dtopic" data-in="dtopic" class="inp" type="search" maxlength="80" placeholder="Digite um tema para sugerir a área">
 <p id="dplace" class="mut" aria-live="polite" style="margin:0;font-size:.82rem"></p>
 <label class="mono mut" style="font-size:.74rem" for="dscope">ÁREA</label>
 <select id="dscope" data-in="dscope" class="inp"><option value=""${DISC.aid?'':' selected'}>Todas as áreas</option>${opt}</select>
 <input id="dq" data-in="dq" class="inp" type="search" maxlength="40" placeholder="Filtrar sugestões" aria-label="Filtrar sugestões" autocomplete="off">
 <div id="dlist" role="group" aria-label="Sugestões"></div>
 <div class="addf"><input id="dfree" data-in="dfree" class="inp" type="text" maxlength="120" placeholder="Não achou? Digite: Libras, ASL" aria-label="Adicionar outros, separados por vírgula"><button type="button" class="btn sm" data-act="discFree">Incluir</button></div>
 <label for="dfreeWhat">Explicação simples para o novo conhecimento (opcional)</label><textarea id="dfreeWhat" class="inp" maxlength="240" rows="2"></textarea>
 <div class="row"><label class="mono mut" style="font-size:.74rem" for="das">ADICIONAR COMO</label><select id="das" data-in="das" class="inp" style="width:auto"><option value="goal">Quero aprender</option><option value="learning">Estou aprendendo</option><option value="known">Já sei</option></select></div>
 <details><summary class="btn sm">Criar uma nova área</summary><div class="box" style="display:grid;gap:8px">
 <label for="dnewdom">Domínio</label><select id="dnewdom" class="inp">${DOMS.map(x=>`<option value="${x.id}"${x.id===domain?' selected':''}>${esc(x.n)}</option>`).join('')}</select>
 <label for="dnewname">Nome da nova área</label><input id="dnewname" class="inp" maxlength="60" placeholder="Ex.: Botânica urbana">
 <label for="dnewdesc">Explicação simples da área (opcional)</label><textarea id="dnewdesc" class="inp" maxlength="240" rows="2" placeholder="O que se estuda nessa área?"></textarea>
 <label for="dnewtopic">Conhecimento para colocar nela (opcional)</label><input id="dnewtopic" class="inp" maxlength="50" placeholder="Ex.: Horta em pequenos espaços">
 <label for="dnewwhat">Explicação simples desse conhecimento (opcional)</label><textarea id="dnewwhat" class="inp" maxlength="240" rows="2"></textarea>
 <button type="button" class="btn pri" data-act="discAreaAdd">Criar área</button></div></details>
 <button class="btn pri" id="dadd" data-act="discAdd">Adicionar</button></div>`;
 discList();if(!d.open)d.showModal()}
function discTarget(){
 const place=$('#dplace'),scope=$('#dscope');if(!place)return;
 const guessed=DISC.topic?classifyArea(DISC.topic):null;
 if(!DISC.manualAid){DISC.aid=guessed||'';if(scope)scope.value=DISC.aid;const domain=$('#dnewdom');if(guessed&&domain)domain.value=ITEMS[guessed].dom;discList()}
 if(DISC.topic&&DISC.manualAid&&DISC.aid)place.textContent=guessed&&guessed!==DISC.aid?`Destino escolhido: ${ITEMS[DISC.aid].path.join(' › ')}. Sugestão local: ${ITEMS[guessed].path.join(' › ')}.`:`Destino escolhido: ${ITEMS[DISC.aid].path.join(' › ')}.`;
 else if(DISC.topic&&guessed)place.textContent=`Sugestão local: ${ITEMS[guessed].path.join(' › ')}. Você pode trocar a área antes de adicionar.`;
 else if(DISC.topic)place.textContent='Não encontrei uma correspondência clara. Escolha uma área ou crie uma nova; o tema não sai deste dispositivo.';
 else place.textContent='';
}
function discList(){const l=$('#dlist');if(!l)return;const q=norm(DISC.q);
 let pool=discPool(DISC.aid);const seen=new Set();pool=pool.filter(p=>{const k=p.aid+'/'+slug(p.n);if(seen.has(k))return false;seen.add(k);return true});
 const extra=[...DISC.sel.entries()].filter(([k,x])=>x.x&&(!DISC.aid||x.aid===DISC.aid));
 const items=pool.filter(p=>!q||norm(p.n).includes(q));
 let h='';
 extra.forEach(([k,x])=>{h+=`<label class="chk"><input type="checkbox" data-in="dsel" data-k="${esc(k)}" data-aid="${x.aid}" data-n="${esc(x.n)}" checked><span>${esc(x.n)} <span class="mut" style="font-size:.78rem">· seu</span></span></label>`});
 items.slice(0,120).forEach(p=>{const k=p.aid+'/'+slug(p.n),b=BYN[norm(p.n)],have=!!ITEMS[k]||!!(b&&ITEMS[b]&&ITEMS[b].par===p.aid),ck=DISC.sel.has(k);
  h+=`<label class="chk"${have?' style="opacity:.5"':''}><input type="checkbox" data-in="dsel" data-k="${esc(k)}" data-aid="${p.aid}" data-n="${esc(p.n)}"${ck?' checked':''}${have?' disabled':''}><span>${esc(p.n)}${have?' <span class="mut" style="font-size:.78rem">(já no atlas)</span>':''}${DISC.aid?'':` <span class="mut" style="font-size:.78rem">· ${esc(ITEMS[p.aid].n)}</span>`}</span></label>`});
 l.innerHTML=h||'<p class="mut" style="padding:10px 0;margin:0">Nada por aqui. Inclua o seu abaixo.</p>';
 const n=DISC.sel.size,bt=$('#dadd');if(bt){bt.textContent=n?`Adicionar ${n} ao atlas`:'Adicionar';bt.disabled=!n}}
function discFree(){const i=$('#dfree');if(!i)return;const what=$('#dfreeWhat').value.trim().slice(0,240),input=i.value.trim()||DISC.topic;
 input.split(',').map(s=>s.trim().slice(0,50)).filter(Boolean).forEach(n=>{const aid=DISC.manualAid&&DISC.aid?DISC.aid:classifyArea(n);if(!aid){toast('Não achei uma área provável para “'+n+'”. Escolha uma área ou crie uma nova.');return}
  const k=aid+'/'+slug(n);if(ITEMS[k]){toast(n+' já está no atlas.');return}
  const inPool=discPool(aid).some(p=>slug(p.n)===slug(n));DISC.sel.set(k,{n,aid,x:!inPool,what})});
 i.value='';$('#dtopic').value='';DISC.topic='';$('#dplace').textContent='';$('#dfreeWhat').value='';discList()}
function discAdd(){const arr=[...DISC.sel.entries()];if(!arr.length)return;let c=0,last='';
 arr.forEach(([k,x])=>{if(ITEMS[k])return;state.custom.push({id:k,par:x.aid,n:x.n,what:x.what||''});c++;last=x.aid});
 build(state.custom,state.customAreas);
 arr.forEach(([k])=>{if(ITEMS[k]&&!state.rec[k])state.rec[k]={s:DISC.as,l:1}});
 const ar=last?ITEMS[last]:null;if(ar){LIB.open[ar.dom]=true;LIB.open[last]=true}
 $('#disc').close();toast(c+(c===1?' conhecimento adicionado.':' conhecimentos adicionados.'));commit()}
function discAreaAdd(){
 const dom=$('#dnewdom').value,name=$('#dnewname').value.trim().slice(0,60),description=$('#dnewdesc').value.trim().slice(0,240),topic=$('#dnewtopic').value.trim().slice(0,50),what=$('#dnewwhat').value.trim().slice(0,240);
 if(!DOM[dom]||!name||!slug(name)){toast('Informe um domínio e um nome válido para a área.');return}
 if(DOM[dom].areas.some(id=>norm(ITEMS[id].n)===norm(name))){toast('Já existe uma área com esse nome nesse domínio.');return}
 if(topic&&!slug(topic)){toast('Informe um nome válido para o conhecimento.');return}
 const id=dom+'/custom/'+slug(name);
 if(ITEMS[id]){toast('Essa área já existe nesse domínio.');return}
 state.customAreas.push({id,dom,n:name,description});let topicId='';
 if(topic){topicId=id+'/'+slug(topic);if(ITEMS[topicId]){state.customAreas.pop();toast('Esse conhecimento já existe nessa área.');return}
  state.custom.push({id:topicId,par:id,n:topic,what});state.rec[topicId]={s:DISC.as,l:1}}
 build(state.custom,state.customAreas);LIB.open[dom]=true;LIB.open[id]=true;$('#disc').close();
 toast(topic?'Nova área e conhecimento adicionados.':'Nova área adicionada ao atlas.');commit();
 if(topicId)openItem(topicId);
}

/* ===== Mapa: constelação, fluxograma e skill tree com subconstelações ===== */
const MAP={mode:'const',path:[],pos:{},v:{k:1,x:0,y:0},nodes:[],edges:[],enter:1,fit:1,drag:null};
const MODES=[['const','Constelação'],['flow','Fluxograma'],['tree','Skill tree']];
const SC={known:'#55f3c8',learning:'#4ce6ff',goal:'#ffd166',none:'#46608f'},BC={lit:'#55f3c8',pulse:'#ec68ff',almost:'#ffd166',dim:'#46608f'};
const gOf=id=>{const k=Object.keys(G).find(k=>BYN[k]===id);return k?G[k]:null};
function mapBuild(){
 const p=MAP.path,nodes=[],edges=[],N=n=>{nodes.push(n);return n},pr={lit:0,pulse:1,almost:2,dim:3};
 const bn=(b,at,layer)=>N({id:'b'+b.i,kind:'bridge',layer,label:b.n,st:b.st,ref:b.i,at,r:17});
 if(!p.length){
  N({id:'you',kind:'you',layer:0,label:'Nv '+C.level,r:40});
  DOMS.forEach(d=>{N({id:d.id,kind:'dom',layer:1,fl:1+d.cl,label:d.sh,col:d.c,r:30,mapped:C.mp[d.id],total:d.total,at:'you'});edges.push({a:'you',b:d.id,t:'h',on:C.mp[d.id]>0,col:d.c})});
  const seen=new Set();DOMS.forEach(d=>d.rel.forEach(x=>{const k=[d.id,x].sort().join('|');if(!seen.has(k)&&DOM[x]){seen.add(k);edges.push({a:d.id,b:x,t:'r'})}}));
  const bp=new Set();C.bridges.filter(b=>b.st==='lit').forEach(b=>{const ds=[...new Set([...b.A,...b.B].map(x=>ITEMS[x].dom))];for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const k=ds[i]+'|'+ds[j];if(!bp.has(k)){bp.add(k);edges.push({a:ds[i],b:ds[j],t:'b'})}}});
 }else if(p.length===1){
  const d=DOM[p[0]],cap=Math.max(2,Math.floor(20/d.areas.length)),shown=new Set(),gh={};
  N({id:d.id,kind:'dom',layer:0,label:d.sh,col:d.c,r:36,self:1,mapped:C.mp[d.id],total:d.total});
  d.areas.forEach(aid=>{const a=ITEMS[aid],mp=a.ch.filter(x=>state.rec[x]).length;N({id:aid,kind:'area',layer:1,label:a.n,col:d.c,r:26,mapped:mp,total:a.ch.length,at:d.id});edges.push({a:d.id,b:aid,t:'h',on:mp>0,col:d.c});
   a.ch.slice(0,cap).forEach(t=>{N({id:t,kind:'topic',layer:2,label:ITEMS[t].n,r:18,at:aid,ref:t});edges.push({a:aid,b:t,t:'h',on:!!state.rec[t],col:d.c});shown.add(t)});
   if(a.ch.length>cap){N({id:'m'+aid,kind:'more',layer:2,label:'+'+(a.ch.length-cap),r:16,at:aid,ref:aid});edges.push({a:aid,b:'m'+aid,t:'h'})}});
  const gd=id=>gh[id]||(gh[id]=N({id:'g'+id,kind:'gdom',layer:3,label:DOM[id].sh,col:DOM[id].c,r:20,ref:id,at:d.id}));
  [...d.rel].filter(x=>DOM[x]).slice(0,4).forEach(x=>edges.push({a:d.id,b:gd(x).id,t:'g'}));
  C.bridges.filter(b=>[...b.A,...b.B].some(x=>ITEMS[x].dom===d.id)).sort((a,b)=>pr[a.st]-pr[b.st]).slice(0,5).forEach(b=>{
   const all=[...b.A,...b.B],mine=all.find(x=>ITEMS[x].dom===d.id),oth=all.find(x=>ITEMS[x].dom!==d.id),at=shown.has(mine)?mine:ITEMS[mine].par,n=bn(b,at,3);
   edges.push({a:at,b:n.id,t:'b',on:b.st!=='dim'});
   if(oth)edges.push({a:n.id,b:gd(ITEMS[oth].dom).id,t:'g'});else{const o2=all.find(x=>x!==mine);if(o2)edges.push({a:n.id,b:shown.has(o2)?o2:ITEMS[o2].par,t:'g'})}});
 }else{
  const a=ITEMS[p[1]],d=DOM[p[0]],set=new Set(a.ch),mp=a.ch.filter(x=>state.rec[x]).length;
  N({id:a.id,kind:'area',layer:0,label:a.n,col:d.c,r:36,self:1,mapped:mp,total:a.ch.length});
  a.ch.forEach(t=>{N({id:t,kind:'topic',layer:1,label:ITEMS[t].n,r:20,at:a.id,ref:t});edges.push({a:a.id,b:t,t:'h',on:!!state.rec[t],col:d.c})});
  C.bridges.filter(b=>[...b.A,...b.B].some(x=>set.has(x))).sort((a,b)=>pr[a.st]-pr[b.st]).slice(0,6).forEach(b=>{
   const all=[...b.A,...b.B],mine=all.find(x=>set.has(x)),oth=all.find(x=>!set.has(x)),n=bn(b,mine,2);edges.push({a:mine,b:n.id,t:'b',on:b.st!=='dim'});
   if(oth){const g=N({id:'gi'+oth+'_'+b.i,kind:'gitem',layer:3,label:ITEMS[oth].n,r:18,ref:oth,at:n.id,col:DOM[ITEMS[oth].dom].c});edges.push({a:n.id,b:g.id,t:'g'})}});
 }
 MAP.nodes=nodes;MAP.edges=edges}
function layout(){
 const ns=MAP.nodes,idx={},top=!MAP.path.length,mode=MAP.mode;ns.forEach(n=>idx[n.id]=n);
 if(mode==='const'){
  const l1=ns.filter(n=>n.layer===1),R1=l1.length>10?300:l1.length>6?230:190;
  ns.forEach(n=>{if(n.layer===0){n.x=0;n.y=0;n.ang=0}});
  l1.forEach((n,i)=>{n.ang=-Math.PI/2+2*Math.PI*i/l1.length;n.x=Math.cos(n.ang)*R1;n.y=Math.sin(n.ang)*R1});
  [2,3].forEach(L=>{const g={};ns.filter(n=>n.layer===L).forEach(n=>(g[n.at]=g[n.at]||[]).push(n));
   for(const k in g){const par=idx[k],m=g[k].length,pr=par?Math.hypot(par.x,par.y):0;
    g[k].forEach((n,j)=>{n.ang=par&&par.layer>0?par.ang+(m>1?(j/(m-1)-.5)*Math.min(1.1,m*.22):0):Math.PI/4+2*Math.PI*j/m;
     const R=par&&par.layer>0?pr+(L===2?140:115):R1+250;n.x=Math.cos(n.ang)*R;n.y=Math.sin(n.ang)*R})}});
 }else{
  const L={};ns.forEach(n=>{const l=top&&n.fl!=null?n.fl:n.layer;(L[l]=L[l]||[]).push(n)});
  const ks=Object.keys(L).map(Number).sort((a,b)=>a-b),mx=ks[ks.length-1]||0;
  ks.forEach(l=>L[l].forEach((n,i,r)=>{const c=i-(r.length-1)/2;if(mode==='flow'){n.x=(l-mx/2)*280;n.y=c*58}else{n.y=(l-mx/2)*140;n.x=c*104}}))}
 ns.forEach(n=>{const o=MAP.pos[n.id];if(o){n.x=o[0];n.y=o[1]}})}
function fitMap(){const s=$('#mapsvg');if(!s)return;const W=s.clientWidth||600,H=s.clientHeight||480;let a=1e9,b=-1e9,c=1e9,d=-1e9;
 MAP.nodes.forEach(n=>{a=Math.min(a,n.x-70);b=Math.max(b,n.x+70);c=Math.min(c,n.y-50);d=Math.max(d,n.y+60)});
 const k=Math.min(1.3,W/((b-a)||1),H/((d-c)||1));MAP.v={k,x:-(a+b)/2*k,y:-(c+d)/2*k}}
const ep=(a,b)=>{const r=Math.round;if(MAP.mode==='flow'){const m=(a.x+b.x)/2;return`M${r(a.x)} ${r(a.y)}C${r(m)} ${r(a.y)} ${r(m)} ${r(b.y)} ${r(b.x)} ${r(b.y)}`}
 if(MAP.mode==='tree'){const m=(a.y+b.y)/2;return`M${r(a.x)} ${r(a.y)}C${r(a.x)} ${r(m)} ${r(b.x)} ${r(m)} ${r(b.x)} ${r(b.y)}`}return`M${r(a.x)} ${r(a.y)}L${r(b.x)} ${r(b.y)}`};
function edgesSvg(){const idx={};MAP.nodes.forEach(n=>idx[n.id]=n);let s='';
 MAP.edges.forEach(e=>{const a=idx[e.a],b=idx[e.b];if(a&&b)s+=`<path class="edge e-${e.t}${e.on?' on':''}" style="--ec:${e.col||'#4ce6ff'}" d="${ep(a,b)}"/>`});return s}
function nodeLabel(n){const r=state.rec[n.ref];
 if(n.kind==='topic'||n.kind==='gitem')return`${ITEMS[n.ref].n}, ${r?ST[r.s][0]+(r.s==='goal'?'':', nível '+r.l):'sem estado'}`;
 if(n.kind==='bridge')return`Ponte ${n.label}, ${{lit:'acesa',pulse:'pulsando',almost:'quase',dim:'apagada'}[n.st]}`;
 if(n.kind==='you')return'Você, nível '+C.level+'. Abrir perfil';
 if(n.kind==='more')return`Mais ${n.label} tópicos. Entrar na área`;
 if(n.kind==='gdom')return`Domínio ligado: ${n.label}. Ir para lá`;
 return`${n.label}, ${n.mapped||0} de ${n.total||0} mapeados${n.self?'. Ver detalhes':'. Entrar'}`}
function nodeSvg(n){
 const r=n.r||20,rec=(n.kind==='topic'||n.kind==='gitem')?state.rec[n.ref]:null;let col=n.col||'#4ce6ff',inner='';
 if(n.kind==='you')inner=`<circle class="bg" r="${r}" stroke="#4ce6ff"/>`+avatar(state.profile.av,'y',true).replace('<svg ','<svg x="-30" y="-40" width="60" height="72" ')+`<text class="lb" y="${r+16}" text-anchor="middle">${esc(n.label)}</text>`;
 else if(n.kind==='dom'||n.kind==='area'){const c=2*Math.PI*(r+5),f=n.total?n.mapped/n.total:0;
  inner=`<circle class="bg" r="${r}" stroke="${col}"/><circle r="${r+5}" fill="none" stroke="${col}" stroke-opacity=".9" stroke-width="3" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90)"/><text class="gl" fill="${col}">${n.mapped}</text><text class="lb" y="${r+18}" text-anchor="middle">${esc(trunc(n.label,22))}</text><text class="lb" y="${r+32}" text-anchor="middle" style="font-size:10px;fill:#93a3bf">${n.mapped}/${n.total}</text>`}
 else if(n.kind==='topic'||n.kind==='gitem'){const c=rec?SC[rec.s]:SC.none,g=rec?ST[rec.s][1]:(n.kind==='gitem'?'↗':'·');
  inner=`<circle class="bg" r="${r}" stroke="${c}"${n.kind==='gitem'?' stroke-dasharray="4 4"':''}${rec?` style="fill:${c}22"`:''}/><text class="gl" fill="${c}">${g}</text><text class="lb" y="${r+15}" text-anchor="middle">${esc(trunc(n.label,20))}</text>`;col=c}
 else if(n.kind==='bridge'){const c=BC[n.st];col=c;inner=`<path class="bg${n.st==='pulse'?' br-pulse':''}" d="M0 -${r}L${r} 0L0 ${r}L-${r} 0Z" stroke="${c}" style="fill:${n.st==='lit'?c+'55':'#0c1424'}"/><text class="gl" fill="${c}" style="font-size:11px">◆</text><text class="lb" y="${r+16}" text-anchor="middle" style="font-size:11px">${esc(trunc(n.label,24))}</text>`}
 else if(n.kind==='more')inner=`<circle class="bg" r="${r}" stroke="#46608f"/><text class="gl" fill="#93a3bf" style="font-size:12px">${esc(n.label)}</text>`;
 else if(n.kind==='gdom'){inner=`<circle class="bg" r="${r}" stroke="${col}" stroke-dasharray="4 4"/><text class="gl" fill="${col}">↗</text><text class="lb" y="${r+15}" text-anchor="middle">${esc(n.label)}</text>`}
 return`<g class="nd" data-n="${esc(n.id)}" tabindex="0" role="button" aria-label="${esc(nodeLabel(n))}" transform="translate(${Math.round(n.x)},${Math.round(n.y)})" style="--nc:${col}">${inner}</g>`}
function drawMap(){
 const s=$('#mapsvg');if(!s)return;const W=s.clientWidth,H=s.clientHeight,v=MAP.v;
 s.innerHTML=`<g id="mg" class="${MAP.enter?'enter':''}" transform="translate(${W/2+v.x},${H/2+v.y}) scale(${v.k})"><g id="eg">${edgesSvg()}</g><g id="ng">${MAP.nodes.map(nodeSvg).join('')}</g></g>`;MAP.enter=0;
 const p=MAP.path;let cr=`<button data-act="crumb" data-id="0">Atlas</button>`;
 if(p[0])cr+=` › <button data-act="crumb" data-id="1">${esc(DOM[p[0]].sh)}</button>`;if(p[1])cr+=` › <span>${esc(ITEMS[p[1]].n)}</span>`;
 $('#mapcr').innerHTML=cr;$('#upb').disabled=!p.length}
function setView(){const g=$('#mg');if(!g)return;const s=$('#mapsvg'),v=MAP.v;g.setAttribute('transform',`translate(${s.clientWidth/2+v.x},${s.clientHeight/2+v.y}) scale(${v.k})`)}
function renderMap(){
 const root=$('#v-mapa');
 if(!$('#mapsvg')){root.innerHTML=`<div class="row between" style="margin-bottom:10px;align-items:flex-end"><div><div class="eyebrow">Mapa de conexões</div><nav class="crumbs" id="mapcr" aria-label="Caminho no mapa"></nav></div>
  <div class="row"><div class="seg" id="modes" role="group" aria-label="Modo de visualização">${MODES.map(([k,t])=>`<button data-act="mode" data-id="${k}">${t}</button>`).join('')}</div><button class="btn sm" id="upb" data-act="up">↑ Subir</button><button class="btn sm" data-act="zoom" data-id="out" aria-label="Reduzir zoom">−</button><button class="btn sm" data-act="zoom" data-id="in" aria-label="Ampliar zoom">+</button><button class="btn sm" data-act="fitmap">Ajustar</button></div></div>
  <div class="mapbox"><svg id="mapsvg" role="group" aria-label="Mapa interativo de conhecimentos"></svg></div>
  <p class="mut" style="font-size:.84rem;margin:10px 0 0">✓ conheço · ◐ desenvolvendo · ☆ quero aprender · ◆ ponte entre áreas. Toque num domínio ou área para entrar. Arraste para mover. Com Ctrl, a roda do mouse dá zoom. As pontes são pistas para explorar, não exigências de currículo.</p>`;bindMap()}
 document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===MAP.mode));
 mapBuild();layout();if(MAP.fit){fitMap();MAP.fit=0}drawMap()}
function mapReset(){MAP.pos={};MAP.fit=1;MAP.enter=1;renderMap()}
function mapAct(n){const k=n.kind;
 if(k==='you'){go('perfil');return}
 if(n.self){openItem(n.id);return}
 if(k==='dom')MAP.path=[n.id];else if(k==='area')MAP.path=[MAP.path[0],n.id];else if(k==='more')MAP.path=[MAP.path[0],n.ref];else if(k==='gdom')MAP.path=[n.ref];
 else if(k==='topic'||k==='gitem'){openItem(n.ref);return}else if(k==='bridge'){openBridge(n.ref);return}else return;
 mapReset()}
function bindMap(){
 const s=$('#mapsvg'),find=id=>MAP.nodes.find(n=>n.id===id);let raf=0;
 const ptr=new Map();let pinch=null;
 const pair=()=>{const [a,b]=[...ptr.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2}};
 s.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});s.setPointerCapture(e.pointerId);
  if(ptr.size===2){MAP.drag=null;pinch=pair();return}
  if(ptr.size>2)return;
  const g=e.target.closest('.nd'),n=g&&find(g.dataset.n);MAP.drag={n,sx:e.clientX,sy:e.clientY,x0:n?n.x:MAP.v.x,y0:n?n.y:MAP.v.y,moved:0}});
 s.addEventListener('pointermove',e=>{if(ptr.has(e.pointerId))ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&ptr.size>=2){const q=pair();zoomMap(q.d/pinch.d,q.cx,q.cy,q.cx-pinch.cx,q.cy-pinch.cy);pinch=q;return}
  const d=MAP.drag;if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(Math.abs(dx)+Math.abs(dy)>5)d.moved=1;if(!d.moved)return;
  if(d.n){d.n.x=d.x0+dx/MAP.v.k;d.n.y=d.y0+dy/MAP.v.k;MAP.pos[d.n.id]=[d.n.x,d.n.y];if(!raf)raf=requestAnimationFrame(()=>{raf=0;const g=s.querySelector(`.nd[data-n="${CSS.escape(d.n.id)}"]`);if(g)g.setAttribute('transform',`translate(${Math.round(d.n.x)},${Math.round(d.n.y)})`);$('#eg').innerHTML=edgesSvg()})}
  else{MAP.v.x=d.x0+dx;MAP.v.y=d.y0+dy;setView()}});
 const end=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=null};
 s.addEventListener('pointerup',e=>{end(e);const d=MAP.drag;MAP.drag=null;if(d&&!d.moved&&d.n)mapAct(d.n)});
 s.addEventListener('pointercancel',e=>{end(e);MAP.drag=null});
 s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('.nd');if(g){e.preventDefault();const n=find(g.dataset.n);n&&mapAct(n)}}});
 s.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zoomMap(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY)},{passive:false})}
// Zoom em torno de um ponto da tela (cx, cy); sem ponto, em torno do centro. dx/dy acompanham o movimento dos dedos.
function zoomMap(f,cx,cy,dx,dy){const s=$('#mapsvg'),v=MAP.v,k=Math.max(.4,Math.min(4,v.k*f)),r=k/v.k;
 let px=0,py=0;if(cx!=null&&s){const b=s.getBoundingClientRect();px=cx-b.left-b.width/2;py=cy-b.top-b.height/2}
 v.x=px-(px-v.x)*r+(dx||0);v.y=py-(py-v.y)*r+(dy||0);v.k=k;setView()}
function mapUp(){if(MAP.path.length){MAP.path.pop();mapReset()}}
function mapTo(id){const it=ITEMS[id];closeDlgs();MAP.path=it.k==='domain'?[id]:it.k==='area'?[it.dom,id]:[it.dom,it.par];MAP.pos={};MAP.fit=1;MAP.enter=1;go('mapa')}

/* ===== Quiz por área (dados em quiz-data.js) ===== */
function areaTerms(aid){const a=ITEMS[aid];return a?(SUG[a.n]||a.ch.map(id=>ITEMS[id].n).join('|')).split('|').filter(Boolean):[]}
function qzList(aid){
 const a=ITEMS[aid],Q=(typeof window!=='undefined'&&window.NEXUS_QUIZ)||{},raw=a&&Q[a.n]||[];
 // Curated questions anchor levels 1, 3 and 5; the local catalog fills levels 2 and 4.
 const out=raw.map((q,i)=>({q,level:[1,3,5][i]||5}));
 const own=areaTerms(aid),others=poolAll().filter(x=>x.aid!==aid).map(x=>areaTerms(x.aid)).filter(x=>x.length>=2);
 const unique=(values,except)=>[...new Set(values.filter(x=>x&&x!==except))];
 const distractors=unique(others.map(x=>x[0]),own[0]).slice(0,3);
 if(own.length>=2&&distractors.length===3){
  out.push({q:[`Qual destes conhecimentos também pertence à área “${a.n}”?`,own[0],...distractors],level:2});
  const correct=`${own[0]} + ${own[1]}`,pairs=unique(others.map(x=>`${x[0]} + ${x[1]}`),correct).slice(0,3);
  if(pairs.length===3)out.push({q:[`Qual par reúne dois conhecimentos da área “${a.n}”?`,correct,...pairs],level:4});
 }
 return out.sort((x,y)=>x.level-y.level);
}
function qzOpts(q){const o=q.slice(1).map((t,i)=>({t,ok:i===0}));let h=0;for(const ch of q[0])h=(h*31+ch.charCodeAt(0))>>>0;const r=h%o.length;return o.slice(r).concat(o.slice(0,r))}
function quizLevel(aid){
 if(UI.qlevel)return UI.qlevel;
 const current=UI.cur&&ITEMS[UI.cur],r=current&&current.k==='topic'&&current.par===aid?state.rec[current.id]:null;
 if(r&&r.s!=='goal')return r.l;
 const levels=ITEMS[aid].ch.map(id=>state.rec[id]).filter(x=>x&&x.s!=='goal').map(x=>x.l);
 return levels.length?Math.max(1,Math.round(levels.reduce((sum,n)=>sum+n,0)/levels.length)):1;
}
const qzQuestions=(aid,level=quizLevel(aid))=>qzList(aid).filter(x=>x.level>=Math.max(1,level-2)&&x.level<=Math.min(5,level+2));
function qzState(aid){const level=quizLevel(aid);if(!UI.qz||UI.qz.id!==aid||UI.qz.level!==level)UI.qz={id:aid,level,i:0,pick:-1,right:0,done:false};return UI.qz}
function quizH(aid){const level=quizLevel(aid),L=qzQuestions(aid,level),a=ITEMS[aid];
 if(!L.length)return`<div class="box">Ainda não há quiz para ${esc(a.n)}.</div>`;
 const z=qzState(aid),saved=(state.quiz||{})[aid]||{},best=saved.levels&&saved.levels[level]||saved;
 const intro=`<div class="mut" style="font-size:.82rem">Quiz de ${esc(a.n)} · nível ${level} · ${L.length} perguntas próximas do seu nível${best&&best.n?` · seu melhor: ${best.best}/${best.n}`:''}</div>
 <label class="mono mut" style="font-size:.74rem" for="qlevel">AJUSTAR NÍVEL DO QUIZ</label><select id="qlevel" data-in="qlevel" class="inp">${[1,2,3,4,5].map(i=>`<option value="${i}"${i===level?' selected':''}>Nível ${i}</option>`).join('')}</select>`;
 if(z.done){const ok=z.right===L.length,msg=ok?'Você acertou todas as perguntas desse nível.':z.right>=Math.ceil(L.length/2)?'Bom resultado. Que tal revisar o que errou?':'Vale estudar mais um pouco e tentar de novo.';
  return`${intro}<div class="box"><b>Você acertou ${z.right} de ${L.length}</b><p style="margin:6px 0 0">${msg}</p></div><div class="row"><button class="btn pri" data-act="qretry" data-id="${aid}">Refazer</button></div>`}
 const item=L[z.i],q=item.q,opts=qzOpts(q),ans=z.pick>=0;
 return`${intro}<div class="box"><div class="mono mut" style="font-size:.74rem">PERGUNTA ${z.i+1} DE ${L.length} · NÍVEL ${item.level}</div><p style="margin:6px 0 10px"><b>${esc(q[0])}</b></p>
 <div class="grid" style="gap:8px" role="group" aria-label="Alternativas">${opts.map((o,i)=>`<button class="btn qopt${ans?(o.ok?' qok':i===z.pick?' qno':''):''}" data-act="qpick" data-id="${aid}" data-v="${i}"${ans?' disabled':''}>${esc(o.t)}</button>`).join('')}</div>
 ${ans?`<p aria-live="polite" style="margin:10px 0 0">${opts[z.pick].ok?'Correto!':'Não foi dessa vez. A resposta certa está destacada.'}</p><div class="row" style="margin-top:8px"><button class="btn pri" data-act="qnext" data-id="${aid}">${z.i+1>=L.length?'Ver resultado':'Próxima'}</button></div>`:''}</div>`}
function qzPick(aid,i){const L=qzQuestions(aid),z=qzState(aid);if(z.done||z.pick>=0||!L[z.i])return;z.pick=i;if(qzOpts(L[z.i].q)[i].ok)z.right++;dlgRender()}
function qzNext(aid){const L=qzQuestions(aid),z=qzState(aid);if(z.pick<0)return;z.pick=-1;z.i++;
 if(z.i>=L.length){z.done=true;z.i=L.length-1;state.quiz=state.quiz||{};const saved=state.quiz[aid]||{},levels={...(saved.levels||{})},old=levels[z.level];levels[z.level]={best:Math.max(old?old.best:0,z.right),n:L.length};state.quiz[aid]={levels};commit()}else dlgRender()}
function qzRetry(aid){UI.qz={id:aid,level:quizLevel(aid),i:0,pick:-1,right:0,done:false};dlgRender()}

/* ===== Diálogos: item (inventário, antes de começar, ficha), ponte, avatar e busca ===== */
function closeDlgs(){['dlg','avDlg','cmd','disc'].forEach(i=>{const d=$('#'+i);if(d.open)d.close()})}
function openItem(id){const it=ITEMS[id];if(!it)return;UI.cur=id;UI.dtab='inv';UI.bridge=null;UI.qlevel=null;UI.qz=null;if(it.k==='topic')touchRecent(id);const d=$('#dlg');if($('#cmd').open)$('#cmd').close();dlgRender();if(!d.open)d.showModal()}
function openBridge(i){UI.bridge=i;UI.cur=null;dlgRender();const d=$('#dlg');if(!d.open)d.showModal()}
const fichaH=d=>['O que é','O que desenvolve','Onde ajuda'].map((t,i)=>`<div class="box"><b>${t}</b><p style="margin:4px 0 0">${esc(d.f[i])}</p></div>`).join('');
function topicWhat(it){
 const g=gOf(it.id),a=ITEMS[it.par],d=DOM[it.dom];
 if(g&&g.what)return g.what;
 if(it.what)return it.what;
 if(a&&a.description)return`“${it.n}” é um tema de ${a.n}. ${a.description}`;
 return`“${it.n}” é um dos conhecimentos de ${a?a.n:'seu atlas'}. Em termos simples, estudar esse tema é entender seus conceitos e como eles aparecem em situações reais. Ele se conecta a ${d?d.f[0].toLowerCase():'outras áreas do conhecimento'}.`;
}
function topicWhy(it){
 const g=gOf(it.id),a=ITEMS[it.par],d=DOM[it.dom];
 return g&&g.why?g.why:(a&&a.description?`Ajuda a aprofundar ${a.n} e a organizar o que você aprende nessa área.`:d.f[2]);
}
function lvInfo(id,n){const g=gOf(id),r=state.rec[id],l=g?g.lv[n-1]:null,t=l?l[0]:GEN[n-1][0],can=l?l[1]:GEN[n-1][1],ex=l?l[2]:'';
 const nx=r&&r.s!=='goal'&&r.l===n&&n<5?(g?g.lv[n][1]:GEN[n][1]):'';
 return`<div class="box" id="lvinfo"><div class="mono" style="font-size:.74rem;color:var(--cy)">${g?'GUIA CURADO':'ESCALA GENÉRICA'} · NÍVEL ${n} · ${esc(t.toUpperCase())}</div><p style="margin:6px 0 0">Você consegue: ${esc(can)}</p>${ex?`<p class="mut" style="margin:4px 0 0">Exemplo: ${esc(ex)}</p>`:''}${nx?`<p style="margin:6px 0 0;color:var(--am)">Próximo desafio (nível ${n+1}): ${esc(nx)}</p>`:''}${g?'<p class="mut" style="font-size:.78rem;margin:6px 0 0">Os conteúdos variam conforme o curso e a instituição.</p>':''}</div>`}
function beforeH(id){const it=ITEMS[id],g=gOf(id),d=DOM[it.dom],r=state.rec[id];
 const base=g?g.base.map(([n,role])=>{const b=BYN[norm(n)],rr=b&&state.rec[b];return b?`<button class="bchip" data-act="open" data-id="${b}">${esc(n)} <span class="mono" style="font-size:.7rem">${role==='f'?'fundamento':'apoio'}${rr?' · '+ST[rr.s][1]:''}</span></button>`:`<span class="bchip">${esc(n)}</span>`}).join(''):ITEMS[it.par].ch.filter(x=>x!==id).slice(0,4).map(b=>`<button class="bchip" data-act="open" data-id="${b}">${esc(ITEMS[b].n)}</button>`).join('');
 const B=(t,x)=>`<div class="box"><b>${t}</b><p style="margin:4px 0 0">${esc(x)}</p></div>`;
 return`${g?'':`<div class="banner" style="margin:0">Ainda não há trilha curada para este tópico. Este é um roteiro geral.</div>`}
 ${B('O que é',topicWhat(it))}${B('Por que aprender',topicWhy(it))}
 <div class="box"><b>${g?'Base necessária':'Vizinhos na mesma área'}</b><div style="margin-top:6px">${base||'<span class="mut">Sem pré-requisitos mapeados.</span>'}</div></div>
 ${B('Como é aprender',g?g.how:`Comece com exemplos simples de ${it.n}, pratique uma ideia de cada vez e registre seu nível. O ritmo depende da sua experiência e do assunto.`)}${B('Primeiro passo (cerca de 20 minutos)',g?g.first:`Procure uma introdução a ${it.n}, anote um exemplo do cotidiano e explique com suas palavras o que entendeu.`)}
 ${r?'':`<button class="btn pri" data-act="goal" data-id="${id}">Adicionar como objetivo</button>`}`}
function dlgRender(){const dlg=$('#dlg');const a=document.activeElement,sig=a&&dlg.contains(a)&&a.dataset&&a.dataset.act?`[data-act="${a.dataset.act}"]${a.dataset.v!=null?`[data-v="${a.dataset.v}"]`:''}`:null;
 const X='<button class="btn sm" data-act="close" aria-label="Fechar">✕</button>';let h='';
 if(UI.bridge!=null){const b=C.bridges[UI.bridge],L={lit:'Ponte acesa',pulse:'Ponte pulsando',almost:'Falta um lado',dim:'Ponte apagada'},side=ids=>ids.map(x=>{const r=state.rec[x];return`<button class="bchip" data-act="open" data-id="${x}">${esc(ITEMS[x].n)} ${r?ST[r.s][1]:''}</button>`}).join('');
  h=`<div class="dh"><div><div class="eyebrow">Ponte entre áreas</div><h2 id="dlgT">◆ ${esc(b.n)}</h2></div>${X}</div><div class="db"><span class="pill" style="--sc:${BC[b.st]}">${L[b.st]}</span><p style="margin:0">${esc(b.d)}</p><div class="box"><b>Lado A</b><div style="margin-top:6px">${side(b.A)}</div></div><div class="box"><b>Lado B</b><div style="margin-top:6px">${side(b.B)}</div></div><p class="mut" style="font-size:.82rem;margin:0">A ponte acende quando você conhece os dois lados. Ela é uma pista para explorar, não uma exigência de currículo.</p></div>`}
 else{const id=UI.cur,it=ITEMS[id];if(!it)return;const d=DOM[it.dom],r=state.rec[id];
  const head=`<div class="dh"><div><div class="crumbs mut">${it.path.slice(0,-1).map(esc).join(' › ')||'Atlas'}</div><h2 id="dlgT">${esc(it.n)}</h2></div>${X}</div>`;
  if(it.k!=='topic'){const mp=it.k==='domain'?C.mp[id]:it.ch.filter(x=>state.rec[x]).length,tt=it.k==='domain'?d.total:it.ch.length;
   h=head+`<div class="db">${fichaH(d)}${it.k==='area'&&it.custom&&it.description?`<div class="box"><b>Sobre esta área</b><p style="margin:4px 0 0">${esc(it.description)}</p></div>`:''}<div class="box">Mapeados: <b>${mp}</b> de ${tt}${it.k==='domain'?` · Maestria: ${rankOf(C.pts[id])} (${C.pts[id]} pts)`:''}</div>${it.k==='area'&&!readOnlyShared?`<div class="box"><b>Quiz da área</b>${quizH(id)}</div>`:''}<div class="row"><button class="btn pri" data-act="mapTo" data-id="${id}">Explorar no mapa</button><button class="btn" data-act="libTo" data-id="${id}">Ver na biblioteca</button></div></div>`}
  else{const T=[['inv','Inventário'],['before','Antes de começar'],...(readOnlyShared?[]:[['quiz','Quiz']]),['ficha','Ficha']];let body='';
   if(UI.dtab==='inv')body=`<div class="row">${['known','learning','goal'].map(s=>`<button class="btn s-${s}" style="border-color:var(--sc)${r&&r.s===s?';background:rgba(255,255,255,.08)':''}" data-act="setS" data-id="${id}" data-v="${s}" aria-pressed="${!!r&&r.s===s}">${ST[s][1]} ${ST[s][0]}</button>`).join('')}${r?`<button class="btn sm" data-act="rmRec" data-id="${id}">Remover</button>`:''}${it.custom?`<button class="btn sm" data-act="delCustom" data-id="${id}">Excluir do atlas</button>`:''}</div>
    <div><div class="mono mut" style="font-size:.74rem;margin-bottom:6px">NÍVEL PESSOAL (1 A 5)</div><div class="row" role="group" aria-label="Nível pessoal">${[1,2,3,4,5].map(i=>`<button class="lvbtn${r&&r.s!=='goal'&&r.l>=i?' on':''}" data-act="setL" data-id="${id}" data-v="${i}" data-lv="${i}" aria-label="Nível ${i}">${i}</button>`).join('')}</div></div>
    ${lvInfo(id,r&&r.s!=='goal'?r.l:1)}
    <div><label class="mut" for="note" style="font-size:.82rem">Anotações suas</label><textarea id="note" data-in="note" maxlength="500" placeholder="Anote onde estudar, dúvidas ou metas">${esc(state.notes[id]||'')}</textarea></div>
    <div class="row"><button class="btn" data-act="mapTo" data-id="${id}">Ver no mapa</button><button class="btn" data-act="libTo" data-id="${id}">Ver na biblioteca</button></div>`;
   else if(UI.dtab==='before')body=beforeH(id);
   else if(UI.dtab==='quiz')body=quizH(it.par);
   else body=`<div class="box"><b>O que é</b><p style="margin:4px 0 0">${esc(topicWhat(it))}</p></div><div class="box"><b>Por que aprender</b><p style="margin:4px 0 0">${esc(topicWhy(it))}</p></div><div class="box"><b>Primeiro passo</b><p style="margin:4px 0 0">${esc(gOf(it.id)?.first||`Procure uma introdução a ${it.n}, anote um exemplo real e explique o que entendeu com suas palavras.`)}</p></div>${fichaH(d)}`;
   h=head+`<div class="dtabs" role="tablist">${T.map(([k,t])=>`<button role="tab" data-act="dtab" data-id="${k}" aria-selected="${UI.dtab===k}">${t}</button>`).join('')}</div><div class="db">${body}</div>`}}
 dlg.innerHTML=h;if(sig){const el=dlg.querySelector(sig);el&&el.focus()}}
function openAv(){avRender();const d=$('#avDlg');if(!d.open)d.showModal()}
function avRender(){const d=$('#avDlg'),av=state.profile.av;const a=document.activeElement,sig=a&&d.contains(a)&&a.dataset&&a.dataset.k?`[data-k="${a.dataset.k}"][data-v="${a.dataset.v}"]`:null;
 const grp=(t,k,opts,lock)=>`<div><div class="mono mut" style="font-size:.74rem;margin-bottom:6px">${t}</div><div class="row">${opts.map(([v,label,sw])=>{const why=lock?lock(v):'';return sw?`<button class="opt" style="background:${sw}" data-act="avset" data-k="${k}" data-v="${v}" aria-pressed="${String(av[k])===String(v)}" aria-label="${esc(label)}" title="${esc(label)}"></button>`:`<button class="optt" data-act="avset" data-k="${k}" data-v="${v}" aria-pressed="${String(av[k])===String(v)}"${why?` disabled title="${esc(why)}"`:''}>${esc(label)}${why?' 🔒':''}</button>`}).join('')}</div>${lock?`<div class="mut" style="font-size:.76rem;margin-top:4px">${opts.map(o=>lock(o[0])?`${o[1]}: ${lock(o[0])}`:'').filter(Boolean).join(' · ')}</div>`:''}</div>`;
 d.innerHTML=`<div class="dh"><h2 id="avT">Editar avatar</h2><button class="btn sm" data-act="close" aria-label="Fechar">✕</button></div><div class="db"><div style="width:150px;margin:auto">${avatar(av,'e')}</div>
 ${grp('PELE','skin',SKIN.map((c,i)=>[i,'Tom '+(i+1),c]))}${grp('CABELO','hair',HAIRN.map((n,i)=>[i,n]))}${grp('COR DO CABELO','hc',HAIRC.map((c,i)=>[i,'Cor '+(i+1),c]))}${grp('OLHOS','eyes',EYEN.map((n,i)=>[i,n]))}
 ${grp('ROUPA','outfit',Object.keys(OUT).map(k=>[k,OUT[k][2]]),v=>unl('outfit',v))}${grp('ACESSÓRIO','acc',Object.keys(ACCN).map(k=>[k,ACCN[k]]),v=>unl('acc',v))}${grp('AURA','aura',Object.keys(AURN).map(k=>[k,AURN[k]]),v=>unl('aura',v))}
 <div class="row"><button class="btn" data-act="avrand">Sortear</button><button class="btn" data-act="avreset">Restaurar</button><button class="btn pri" data-act="close">Pronto</button></div></div>`;
 if(sig){const el=d.querySelector(sig);el&&el.focus()}}
const CM={i:0,res:[]};
function openCmd(){const d=$('#cmd');d.innerHTML=`<div class="db" style="padding-top:18px"><label class="sr" for="cq">Buscar</label><input type="search" id="cq" placeholder="Buscar domínio, área, tópico ou ponte" autocomplete="off" data-in="cmd"><div id="cres" role="listbox" aria-label="Resultados"></div><div class="mut" style="font-size:.78rem">↑ ↓ navegam · Enter abre · Esc fecha</div></div>`;CM.i=0;cmdList('');if(!d.open)d.showModal();$('#cq').focus()}
function cmdList(q){const nq=norm(q);let res=[];
 if(!nq)res=state.recent.filter(id=>ITEMS[id]).map(id=>({id,t:'i'}));
 else{Object.values(ITEMS).forEach(it=>{const n=norm(it.n);if(n.includes(nq))res.push({id:it.id,t:'i',s:n.startsWith(nq)?0:1})});BR.forEach(b=>{if(norm(b.n).includes(nq))res.push({id:b.i,t:'b',s:1})});res.sort((a,b)=>a.s-b.s)}
 CM.res=res.slice(0,10);CM.i=Math.min(CM.i,Math.max(0,CM.res.length-1));cmdRows()}
function cmdRows(){const K={domain:'Domínio',area:'Área',topic:'Tópico'};
 $('#cres').innerHTML=CM.res.length?CM.res.map((r,i)=>{const it=r.t==='i'?ITEMS[r.id]:null;return`<button class="cmdr" role="option" data-act="cmdgo" data-id="${i}" aria-selected="${i===CM.i}"><span>${esc(it?it.n:'◆ '+C.bridges[r.id].n)}${it&&it.k==='topic'?`<span class="mut" style="font-size:.78rem"> · ${esc(it.path[1])}</span>`:''}</span><span class="mono mut" style="font-size:.72rem">${it?K[it.k]:'Ponte'}</span></button>`}).join(''):`<p class="mut">${$('#cq')&&$('#cq').value?'Nada encontrado.':'Digite para buscar. Os itens abertos recentemente aparecem aqui.'}</p>`}
function cmdGo(i){const r=CM.res[i];if(!r)return;$('#cmd').close();if(r.t==='b')return openBridge(r.id);const it=ITEMS[r.id];if(it.k==='topic')openItem(r.id);else libTo(r.id)}


/* ===== Compartilhamento de perfil ===== */
function shareSnapshot(){
 const records={};
 Object.keys(state.rec||{}).forEach(id=>{const r=state.rec[id];if(ITEMS[id]&&r&&['known','learning','goal'].includes(r.s))records[id]={s:r.s,l:Math.max(1,Math.min(5,Number(r.l)||1))}});
 const used=new Set(Object.keys(records));
 const custom=(state.custom||[]).filter(c=>used.has(c.id)).map(c=>({id:c.id,par:c.par,n:String(c.n||'').slice(0,50),what:String(c.what||'').slice(0,240)}));
 const customAreas=(state.customAreas||[]).filter(a=>[...used].some(id=>ITEMS[id]&&ITEMS[id].par===a.id)).map(a=>({id:a.id,dom:a.dom,n:String(a.n||'').slice(0,60),description:String(a.description||'').slice(0,240)}));
 return {version:1,profile:{name:String(state.profile.name||'Explorador').slice(0,30),av:{...state.profile.av}},records,custom,customAreas};
}
function base64UrlEncode(text){
 const bytes=new TextEncoder().encode(text);let binary='';
 for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function makeShareArtifact(){
 const data=shareSnapshot(),token=base64UrlEncode(JSON.stringify(data));
 const base=location.href.split('#')[0];
 return {data,token,url:base+'#share='+token};
}
function decodeSharedSnapshot(data){
 if(!data||data.version!==1||!data.profile||typeof data.profile!=='object')return null;
 const name=typeof data.profile.name==='string'?data.profile.name.slice(0,30):'Explorador';
 const src=data.profile.av&&typeof data.profile.av==='object'?data.profile.av:{};
 const num=(x,min,max,def)=>Number.isInteger(Number(x))&&Number(x)>=min&&Number(x)<=max?Number(x):def;
 const av={skin:num(src.skin,0,4,AVD.skin),hair:num(src.hair,0,4,AVD.hair),hc:num(src.hc,0,5,AVD.hc),eyes:num(src.eyes,0,2,AVD.eyes),outfit:['astronaut','botanist','alchemist','cyber'].includes(src.outfit)?src.outfit:AVD.outfit,acc:['none','glasses','phones','antenna','laurel'].includes(src.acc)?src.acc:AVD.acc,aura:['none','cyan','mint','magenta','amber'].includes(src.aura)?src.aura:AVD.aura};
 const customAreas=Array.isArray(data.customAreas)?data.customAreas.slice(0,200).filter(a=>a&&typeof a.dom==='string'&&typeof a.n==='string'&&a.n.trim()&&a.n.length<=60&&/^[a-z0-9-]+$/.test(a.dom)&&a.id===a.dom+'/custom/'+slug(a.n)).map(a=>({id:a.id,dom:a.dom,n:a.n.trim(),description:typeof a.description==='string'?a.description.slice(0,240):''})):[];
 const custom=Array.isArray(data.custom)?data.custom.slice(0,1000).filter(c=>c&&typeof c.par==='string'&&typeof c.n==='string'&&c.n.trim()&&c.n.length<=50&&/^[a-z0-9/-]+$/.test(c.par)&&c.id===c.par+'/'+slug(c.n)).map(c=>({id:c.id,par:c.par,n:c.n.trim(),what:typeof c.what==='string'?c.what.slice(0,240):''})):[];
 const validParents=new Set([...customAreas.map(a=>a.id)]);
 custom.forEach(c=>{if(/^[a-z0-9-]+\/[a-z0-9-]+$/.test(c.par))validParents.add(c.par)});
 const safeCustom=custom.filter(c=>validParents.has(c.par));
 const records={};if(data.records&&typeof data.records==='object')Object.entries(data.records).slice(0,2000).forEach(([id,r])=>{if(/^[a-z0-9/-]+$/.test(id)&&r&&['known','learning','goal'].includes(r.s))records[id]={s:r.s,l:num(r.l,1,5,1)}});
 return {v:2,profile:{name,av},rec:records,custom:safeCustom,customAreas,notes:{},dis:[],seen:[],recent:[]};
}
async function readSharedState(){
 const match=location.hash.match(/^#share=([A-Za-z0-9_.-]+)$/);if(!match)return null;
 return parseShareToken(match[1]);
}
let shareErr='';
async function fetchAliasSnapshot(alias){
 try{
  const r=await fetch(`/api/aliases/${alias}`,{cache:'no-store'});
  if(r.status===404){shareErr='Este perfil não existe ou o link expirou.';return null}
  if(!r.ok){shareErr='Não foi possível carregar o perfil agora. Tente de novo em instantes.';return null}
  const s=decodeSharedSnapshot((await r.json()).snapshot);if(!s)shareErr='O perfil deste link está inválido.';return s;
 }catch(e){shareErr='Não foi possível carregar o perfil. Verifique a conexão e tente de novo.';return null}
}
async function parseShareToken(token){
 shareErr='';
 if(!token||token.length>250000)return null;
 if(token.length<=40&&/^[A-Za-z0-9-]+$/.test(token))return fetchAliasSnapshot(token);
 if(token[0]==='Z'){try{return decodeSharedSnapshot(unpackSnapshot(await unzipB64(token.slice(token[1]==='.'?2:1))))}catch(e){return null}}
 const match=[null,token];
 try{let raw=match[1].replace(/-/g,'+').replace(/_/g,'/');raw+='='.repeat((4-raw.length%4)%4);const binary=atob(raw),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));return decodeSharedSnapshot(JSON.parse(new TextDecoder().decode(bytes)))}catch(e){return null}
}
function unavailableSharedState(message){
 shareLoadError=message;
 return {v:2,profile:{name:'Link indisponível',av:{...AVD}},rec:{},custom:[],customAreas:[],notes:{},dis:[],seen:[],recent:[]};
}
async function loadSharedState(){
 const legacy=await readSharedState();if(legacy)return legacy;
 if(/^#share=/.test(location.hash))return unavailableSharedState(shareErr||'Este link de perfil está incompleto ou inválido. Peça um novo link.');
 if(!location.pathname.startsWith('/s/'))return null;
 const match=location.pathname.match(/^\/s\/([A-Za-z0-9_-]{16})\/?$/);
 if(!match)return unavailableSharedState('Este link curto é inválido. Crie um novo link pelo perfil.');
 try{
  const response=await fetch(`/api/shares/${match[1]}`,{cache:'no-store'});
  if(response.status===404)return unavailableSharedState('Este link expirou ou não existe. Links curtos ficam disponíveis por 90 dias.');
  if(!response.ok)return unavailableSharedState('Não foi possível carregar o perfil compartilhado. Tente novamente mais tarde.');
  const body=await response.json(),shared=decodeSharedSnapshot(body.snapshot);
  return shared||unavailableSharedState('O snapshot deste link está inválido.');
 }catch(e){return unavailableSharedState('Não foi possível carregar o perfil compartilhado. Verifique a conexão e tente novamente.')}
}
let shortApiDown=false;
const IDKEY='nexus-share-id';
function shareIdentity(){
 try{const o=JSON.parse(localStorage.getItem(IDKEY));if(o&&typeof o.owner==='string'&&/^[A-Za-z0-9_-]{20,80}$/.test(o.owner))return {owner:o.owner,alias:typeof o.alias==='string'?o.alias:''}}catch(e){}
 const owner=b64u(crypto.getRandomValues(new Uint8Array(24)));saveShareIdentity({owner,alias:''});return {owner,alias:''};
}
function saveShareIdentity(o){try{localStorage.setItem(IDKEY,JSON.stringify(o))}catch(e){}}
const OUTF=['astronaut','botanist','alchemist','cyber'],ACCS=['none','glasses','phones','antenna','laurel'],AURS=['none','cyan','mint','magenta','amber'],STL={k:'known',l:'learning',g:'goal'};
function b64u(bytes){let b='';for(let i=0;i<bytes.length;i+=0x8000)b+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function zipB64(text){const out=new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'));return b64u(new Uint8Array(await new Response(out).arrayBuffer()))}
async function unzipB64(tok){
 let raw=tok.replace(/-/g,'+').replace(/_/g,'/');raw+='='.repeat((4-raw.length%4)%4);
 const bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),rd=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let n=0;
 for(;;){const {done,value}=await rd.read();if(done)break;n+=value.length;if(n>400000){rd.cancel();throw new Error('too_big')}parts.push(value)}
 return new TextDecoder().decode(await new Blob(parts).arrayBuffer());
}
function sugName(id){const i=id.lastIndexOf('/'),par=ITEMS[id.slice(0,i)];if(!par||par.k!=='area'||!SUG[par.n])return null;const seg=id.slice(i+1);return SUG[par.n].split('|').find(n=>slug(n)===seg)||null}
function packSnapshot(d){
 const g={},extra=[],av=d.profile.av;
 Object.entries(d.records).forEach(([k,v])=>{const i=k.lastIndexOf('/'),a=k.slice(0,i),sl=v.s[0]+v.l;((g[a]=g[a]||{})[sl]=g[a][sl]||[]).push(k.slice(i+1))});
 d.custom.forEach(c=>{if(sugName(c.id)!==c.n||c.what)extra.push('@'+[c.id,c.n,c.what||''].map(encodeURIComponent).join('='))});
 (d.customAreas||[]).forEach(a=>extra.push('!'+[a.id,a.dom,a.n,a.description||''].map(encodeURIComponent).join('=')));
 const head=['1',String(d.profile.name).replace(/[\t\n\r]/g,' '),av.skin,av.hair,av.hc,av.eyes,OUTF.indexOf(av.outfit),ACCS.indexOf(av.acc),AURS.indexOf(av.aura)].join('\t');
 return [head,...Object.entries(g).map(([a,m])=>a+'|'+Object.entries(m).map(([sl,ls])=>sl+'='+ls.join(',')).join(';')),...extra].join('\n');
}
function unpackSnapshot(text){
 const lines=text.split('\n'),h=lines[0].split('\t');if(h[0]!=='1')return null;
 const records={},extras={},customAreas=[];
 lines.slice(1).forEach(ln=>{if(!ln)return;
  if(ln[0]==='!'){const p=ln.slice(1).split('=');if(p.length===4){try{customAreas.push({id:decodeURIComponent(p[0]),dom:decodeURIComponent(p[1]),n:decodeURIComponent(p[2]),description:decodeURIComponent(p[3])})}catch(e){}}return}
  if(ln[0]==='@'){const j=ln.indexOf('=');if(j>1){const p=ln.slice(j+1).split('=');try{extras[decodeURIComponent(ln.slice(1,j))]={n:decodeURIComponent(p[0]),what:decodeURIComponent(p[1]||'')}}catch(e){extras[ln.slice(1,j)]={n:ln.slice(j+1),what:''}}}return}
  const p=ln.indexOf('|');if(p<1)return;const a=ln.slice(0,p);
  ln.slice(p+1).split(';').forEach(grp=>{const e=grp.indexOf('='),sl=grp.slice(0,e),s=STL[sl[0]],l=+sl.slice(1);if(!s||!(l>=1&&l<=5))return;grp.slice(e+1).split(',').forEach(seg=>{if(seg)records[a+'/'+seg]={s,l}})});
 });
 const custom=[];
 Object.keys(records).forEach(id=>{const it=ITEMS[id];if(it&&!it.custom)return;const i=id.lastIndexOf('/'),extra=extras[id],name=extra?extra.n:sugName(id)||id.slice(i+1).replace(/-/g,' ').replace(/^./,c=>c.toUpperCase());custom.push({id,par:id.slice(0,i),n:name.slice(0,50),what:extra&&extra.what||''})});
 return {version:1,profile:{name:h[1],av:{skin:+h[2],hair:+h[3],hc:+h[4],eyes:+h[5],outfit:OUTF[+h[6]],acc:ACCS[+h[7]],aura:AURS[+h[8]]}},records,custom,customAreas};
}
async function createShortShareLink(data){
 if(!shortApiDown){
  try{
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),6000);
   const id=shareIdentity();
   const response=await fetch('/api/aliases',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({snapshot:data,alias:id.alias,owner:id.owner}),signal:ctl.signal});clearTimeout(timer);
   const body=await response.json().catch(()=>null);
   if(response.ok&&body&&/^[A-Za-z0-9-]{2,36}$/.test(body.alias)){
    saveShareIdentity({owner:id.owner,alias:body.alias});
    return {url:(location.pathname.startsWith('/s/')?location.origin+'/':location.origin+location.pathname)+'#share='+body.alias,kind:'short'};
   }
   if(response.status!==400&&response.status!==413&&response.status!==429)shortApiDown=true;
  }catch(e){shortApiDown=true}
 }
 const base=location.pathname.startsWith('/s/')?location.origin+'/':location.href.split('#')[0];
 if(typeof CompressionStream==='function')return {url:base+'#share=Z.'+await zipB64(packSnapshot(data)),kind:'static'};
 return {url:base+'#share='+base64UrlEncode(JSON.stringify(data)),kind:'static'};
}
const shareNote=kind=>kind==='short'?'O link dura 90 dias desde o último uso e é atualizado quando você compartilha de novo.':'O perfil vai dentro do link, que não expira.';
async function copyShareText(text){
 try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true}}catch(e){}
 const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok;
}
function profileStatusText(){
 const p=state.profile,c=C.cnt;
 return `Nexus · ${p.name||'Explorador'} — Nível ${C.level}, ${C.xp} XP\nJá conheço: ${c.known} · Estou desenvolvendo: ${c.learning} · Quero aprender: ${c.goal} · Mapeados: ${C.mapped}`;
}
async function shareStatus(){
 if(readOnlyShared&&shareLoadError){toast('Este link não está disponível para compartilhar.');return}
 const data=shareSnapshot(),text=profileStatusText();toast('Gerando link…');
 try{
  const {url,kind}=await createShortShareLink(data);lastShareArtifact={data,token:'',url};
  if(navigator.share){try{await navigator.share({title:`Perfil Nexus de ${state.profile.name||'Explorador'}`,text,url});toast('Status compartilhado. '+shareNote(kind));return}catch(e){if(e&&e.name==='AbortError')return}}
  const ok=await copyShareText(`${text}\n${url}`);toast(ok?'Resumo e link copiados. '+shareNote(kind):'Link criado; não foi possível copiar automaticamente. Use "Salvar perfil para compartilhar".');
 }catch(e){toast('Não foi possível gerar o link. Use "Salvar perfil para compartilhar" para baixar o JSON.')}
}
function openShareDialog(){
 lastShareArtifact=null;
 const field=$('#shareUrl'),msg=$('#shareMsg'),copy=$('#copyShareBtn'),native=$('#nativeShareBtn'),generate=$('#generateShareBtn');
 if(field){field.value='';field.disabled=true}if(copy)copy.disabled=true;if(native)native.disabled=true;
 if(generate){generate.disabled=false;generate.textContent='Gerar link'}
 if(msg)msg.textContent='Gere um link para enviar a quem quiser ou baixe uma cópia JSON. Quem tiver o JSON pode importá-lo pelo botão "Importar perfil".';
 const dlg=$('#shareDlg');if(dlg&&!dlg.open)dlg.showModal();
}
async function generateShareLink(){
 if(readOnlyShared&&shareLoadError){toast('Este link não está disponível para criar outro compartilhamento.');return}
 const button=$('#generateShareBtn'),field=$('#shareUrl'),msg=$('#shareMsg'),copy=$('#copyShareBtn'),native=$('#nativeShareBtn');
 if(button)button.disabled=true;if(msg)msg.textContent='Gerando link seguro…';
 const data=shareSnapshot();
 try{
  const {url,kind}=await createShortShareLink(data);lastShareArtifact={data,token:'',url};
  if(field){field.value=url;field.disabled=false}if(copy)copy.disabled=false;if(native)native.disabled=false;
  if(button){button.textContent='Link gerado';button.disabled=false}
  const ok=await copyShareText(url);if(msg)msg.textContent=(ok?'Link copiado. ':'Link gerado; copie-o no campo. ')+shareNote(kind);
 }catch(e){if(msg)msg.textContent='Não foi possível gerar o link. Baixe o perfil JSON e envie o arquivo.';if(button)button.disabled=false}
}
async function copyShareLink(){
 const field=$('#shareUrl'),url=(field&&field.value)||(lastShareArtifact&&lastShareArtifact.url);
 if(!url){const msg=$('#shareMsg');if(msg)msg.textContent='Gere um link antes de copiá-lo.';return}
 const ok=await copyShareText(url);const msg=$('#shareMsg');if(msg)msg.textContent=ok?'Link copiado para a área de transferência.':'Não foi possível copiar automaticamente. Selecione e copie o link.';
}
async function nativeShareProfile(){
 const artifact=lastShareArtifact;
 if(!artifact){const msg=$('#shareMsg');if(msg)msg.textContent='Gere um link antes de compartilhar.';return}
 if(navigator.share){try{await navigator.share({title:`Perfil Nexus de ${state.profile.name||'Explorador'}`,text:'Veja meu perfil e meus status no Nexus.',url:artifact.url});return}catch(e){if(e&&e.name==='AbortError')return}}
 await copyShareLink();
}
function downloadShareProfile(){
 const artifact=lastShareArtifact||makeShareArtifact();
 const file={format:'nexus-profile',...artifact.data,exportedAt:new Date().toISOString()};
 const blob=new Blob([JSON.stringify(file,null,2)],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=`nexus-perfil-${slug(state.profile.name||'explorador')||'explorador'}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 const msg=$('#shareMsg');if(msg)msg.textContent='Cópia JSON baixada.';
}

/* ===== Importar perfil ===== */
let IMP=null;
async function impParse(text){
 text=String(text||'').trim();if(!text)throw new Error('Cole um link, um código ou escolha um arquivo JSON.');
 if(text[0]==='{'){
  const o=JSON.parse(text);if(o.format&&o.format!=='nexus-profile')throw new Error('Este arquivo não é um perfil do Nexus.');
  const s=decodeSharedSnapshot(o);if(!s)throw new Error('Perfil inválido.');return s;
 }
 const h=text.match(/#share=([A-Za-z0-9_.-]+)/);
 if(h){
  if(h[1].length<=40&&/^[A-Za-z0-9-]+$/.test(h[1])){
   let origin='';try{origin=new URL(text.split(/\s/).find(w=>/^https?:/i.test(w))||'').origin}catch(e){}
   if(origin&&origin!==location.origin)throw new Error('Este link pertence a outro site. Abra-o lá e use "Salvar como meu perfil".');
  }
  const s=await parseShareToken(h[1]);if(!s)throw new Error(shareErr||'Link inválido ou incompleto.');return s;
 }
 const c=text.match(/\/s\/([A-Za-z0-9_-]{16})(?![A-Za-z0-9_-])/)||text.match(/^([A-Za-z0-9_-]{16})$/);
 if(c){
  if(/^https?:/i.test(text)&&new URL(text).origin!==location.origin)throw new Error('Links curtos só podem ser importados no site que os criou. Abra o link e use "Salvar como meu perfil".');
  const r=await fetch(`/api/shares/${c[1]}`,{cache:'no-store'});
  if(r.status===404)throw new Error('Este link expirou ou não existe.');
  if(!r.ok)throw new Error('Não foi possível consultar o link curto agora.');
  const s=decodeSharedSnapshot((await r.json()).snapshot);if(!s)throw new Error('Perfil inválido.');return s;
 }
 throw new Error('Não reconheci esse conteúdo. Use o JSON baixado ou um link de perfil do Nexus.');
}
function impShow(){
 const box=$('#impPrev'),r=$('#impReplace'),m=$('#impMerge');
 if(!IMP){box.hidden=true;r.disabled=m.disabled=true;return}
 const c={known:0,learning:0,goal:0};Object.values(IMP.rec).forEach(x=>{if(c[x.s]!=null)c[x.s]++});
 box.hidden=false;box.innerHTML=`<b>${esc(IMP.profile.name)}</b><span class="mut">${c.known} já conheço · ${c.learning} desenvolvendo · ${c.goal} quero aprender · ${IMP.custom.length} tópicos próprios · ${(IMP.customAreas||[]).length} áreas próprias</span>`;
 r.disabled=m.disabled=false;
}
function openImport(pre){
 IMP=pre||null;const d=$('#importDlg');$('#impText').value='';$('#impMsg').textContent=pre?'Escolha como guardar este perfil.':'Escolha o arquivo JSON baixado ou cole um link de perfil.';
 impShow();if(!d.open)d.showModal();
}
async function impLoad(text){
 const msg=$('#impMsg');IMP=null;impShow();msg.textContent='Lendo…';
 try{IMP=await impParse(text);impShow();msg.textContent='Perfil lido. Escolha como importar.'}
 catch(e){msg.textContent=e&&e.message?e.message:'Não foi possível ler o perfil.'}
}
function applyImport(mode){
 if(!IMP)return;
 const snap=IMP,local=readOnlyShared?(load()||defState()):state;
 const mine=Object.fromEntries(Object.entries(local.rec||{}).filter(([k,x])=>!x.demo));
 let profile,rec,custom,customAreas;
 if(mode==='replace'){profile={name:snap.profile.name,av:{...snap.profile.av}};rec={...snap.rec};custom=[...snap.custom];customAreas=[...(snap.customAreas||[])]}
 else{
  profile=local.profile;rec={...snap.rec,...mine};custom=[...(local.custom||[])];customAreas=[...(local.customAreas||[])];
  const ids=new Set(custom.map(c=>c.id));snap.custom.forEach(c=>{if(!ids.has(c.id))custom.push(c)});
  const areaIds=new Set(customAreas.map(a=>a.id));(snap.customAreas||[]).forEach(a=>{if(!areaIds.has(a.id))customAreas.push(a)});
 }
 const next={...local,profile,rec,custom,customAreas};
 if(readOnlyShared){
  try{localStorage.setItem(KEY,JSON.stringify(next))}catch(e){toast('Este navegador não permitiu salvar o perfil.');return}
  location.href=(location.pathname.startsWith('/s/')?'/':location.href.split('#')[0])+'#perfil';location.reload();return;
 }
 build(next.custom,next.customAreas);Object.keys(next.rec).forEach(id=>{if(!ITEMS[id])delete next.rec[id]});
 state=next;C=calc();state.seen=ACH.filter(a=>a[3](C)).map(a=>a[0]);
 $('#importDlg').close();toast(mode==='replace'?'Perfil importado. Ele substituiu o seu.':'Perfil mesclado com o seu.');commit();
}

/* ===== Navegação e eventos ===== */
function go(t){UI.tab=t;if(!readOnlyShared&&location.hash.slice(1)!==t)location.hash=t;document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='v-'+t);if(t==='mapa'){MAP.fit=1;MAP.enter=1}render();window.scrollTo(0,0)}
function libTo(id){const it=ITEMS[id];closeDlgs();LIB.q='';LIB.f='all';LIB.min=0;LIB.open[it.dom]=true;if(it.k==='area')LIB.open[id]=true;if(it.k==='topic')LIB.open[it.par]=true;go('biblioteca');setTimeout(()=>{const e=document.querySelector(`#v-biblioteca [data-id="${CSS.escape(it.k==='topic'?it.par:id)}"]`);e&&e.scrollIntoView({block:'start'})},30)}
function render(){
 const ae=document.activeElement,fid=ae&&ae.id&&ae.closest&&ae.closest('.view')?ae.id:null,ss=fid&&ae.selectionStart;
 renderHUD();if(UI.tab==='perfil')renderPerfil();else if(UI.tab==='biblioteca')renderBiblioteca();else renderMap();
 if($('#dlg').open)dlgRender();if($('#avDlg').open)avRender();
 if(fid){const e=document.getElementById(fid);if(e){e.focus();try{e.setSelectionRange(ss,ss)}catch(x){}}}
 if(UI.pop)setTimeout(()=>{UI.pop=0},900)}
document.addEventListener('click',e=>{
 if(e.target.tagName==='DIALOG'){e.target.close();return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id,v=b.dataset.v;
  if(readOnlyShared&&!['tab','sort','libf','togDom','togArea','open','bridge','libTo','mapTo','mode','up','fitmap','zoom','crumb','cmd','cmdgo','shareStatus','saveShare','generateShare','copyShare','nativeShare','downloadShare','exitShared','close','importShared','import','impPick','impRead','impReplace','impMerge'].includes(a)){toast('Este snapshot é somente leitura.');return}
 switch(a){
  case'tab':go(id);break;case'open':openItem(id);break;case'close':b.closest('dialog').close();break;case'cmd':openCmd();break;case'avatar':openAv();break;case'shareStatus':shareStatus();break;case'saveShare':openShareDialog();break;case'generateShare':generateShareLink();break;case'copyShare':copyShareLink();break;case'nativeShare':nativeShareProfile();break;case'downloadShare':downloadShareProfile();break;case'import':openImport();break;case'importShared':openImport(state);break;case'impPick':$('#impFile').click();break;case'impRead':impLoad($('#impText').value);break;case'impReplace':applyImport('replace');break;case'impMerge':applyImport('merge');break;case'exitShared':location.href=(location.pathname.startsWith('/s/')?'/':location.href.split('#')[0])+'#perfil';location.reload();break;
  case'sort':UI.sort=id;render();break;
  case'editName':UI.edit=!UI.edit;render();if(UI.edit){const i=$('#pname');i&&i.focus()}break;
  case'demoClear':for(const k in state.rec)if(state.rec[k].demo)delete state.rec[k];C=calc();state.seen=ACH.filter(x=>x[3](C)).map(x=>x[0]);commit();toast('Exemplo apagado. Agora o atlas é seu.');break;
  case'goal':setRec(id,'goal',1);toast('Adicionado aos seus objetivos.');break;
  case'dis':state.dis.push(id);save();render();break;
  case'libf':LIB.f=id;render();break;case'togDom':case'togArea':LIB.open[id]=!LIB.open[id];render();break;
  case'libTo':libTo(id);break;case'mapTo':mapTo(id);break;case'bridge':openBridge(+id);break;
  case'setS':setRec(id,v);break;case'rmRec':setRec(id,null);break;
  case'setL':{const r=state.rec[id];setRec(id,r&&r.s!=='goal'?r.s:'known',+v);break}
  case'dtab':UI.dtab=id;dlgRender();break;case'qpick':qzPick(id,+v);break;case'qnext':qzNext(id);break;case'qretry':qzRetry(id);break;
  case'avset':{const k=b.dataset.k,x=['skin','hair','hc','eyes'].includes(k)?+b.dataset.v:b.dataset.v;if(!unl(k,x)){state.profile.av[k]=x;save();render()}break}
  case'avrand':{const av=state.profile.av,pick=a=>a[Math.floor(Math.random()*a.length)];av.skin=pick([0,1,2,3,4]);av.hair=pick([0,1,2,3,4]);av.hc=pick([0,1,2,3,4,5]);av.eyes=pick([0,1,2]);
   av.outfit=pick(Object.keys(OUT).filter(k=>!unl('outfit',k)));av.acc=pick(Object.keys(ACCN).filter(k=>!unl('acc',k)));av.aura=pick(Object.keys(AURN).filter(k=>!unl('aura',k)));save();render();break}
  case'avreset':state.profile.av={...AVD};save();render();break;
  case'mode':MAP.mode=id;mapReset();break;case'up':mapUp();break;case'fitmap':mapReset();break;
  case'zoom':zoomMap(id==='in'?1.2:1/1.2);break;
  case'crumb':if(id==='0')MAP.path=[];else MAP.path=MAP.path.slice(0,1);mapReset();break;
  case'disc':openDisc(id);break;case'discAdd':discAdd();break;case'discFree':discFree();break;case'discAreaAdd':discAreaAdd();break;
  case'delCustom':{state.custom=state.custom.filter(c=>c.id!==id);delete state.rec[id];delete state.notes[id];state.recent=state.recent.filter(x=>x!==id);build(state.custom,state.customAreas);closeDlgs();toast('Removido do atlas.');commit();break}
  case'cmdgo':cmdGo(+id);break}});
document.addEventListener('submit',e=>{if(readOnlyShared){e.preventDefault();return}const f=e.target.closest('[data-form="add"]');if(!f)return;e.preventDefault();
 const inp=f.querySelector('input'),n=inp.value.trim().slice(0,50);if(!n)return;const area=f.dataset.area,id=area+'/'+slug(n);
 if(ITEMS[id]){toast('Esse conhecimento já existe nesta área.');return}
 state.custom.push({id,par:area,n});build(state.custom,state.customAreas);LIB.open[area]=true;toast('Adicionado: '+n);commit()});
let noteT=0;
document.addEventListener('input',e=>{const t=e.target,k=t.dataset&&t.dataset.in;if(!k)return;if(readOnlyShared&&['name','note'].includes(k))return;
 if(k==='q'){LIB.q=t.value;render()}else if(k==='min'){LIB.min=+t.value;render()}
 else if(k==='name'){state.profile.name=t.value.slice(0,30);save()}
 else if(k==='note'){clearTimeout(noteT);noteT=setTimeout(()=>{if(UI.cur){state.notes[UI.cur]=t.value;save()}},300)}
 else if(k==='cmd'){CM.i=0;cmdList(t.value)}
 else if(k==='dq'){DISC.q=t.value;discList()}
 else if(k==='dtopic'){DISC.topic=t.value;discTarget()}
 else if(k==='dfree'){DISC.topic=t.value.split(',')[0];discTarget()}});
document.addEventListener('change',e=>{
 if(e.target.id==='impFile'){const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;if(f.size>600000){IMP=null;impShow();$('#impMsg').textContent='Arquivo grande demais para ser um perfil do Nexus.';return}f.text().then(impLoad).catch(()=>{$('#impMsg').textContent='Não foi possível ler o arquivo.'});return}
 const t=e.target,k=t.dataset&&t.dataset.in;if(!k)return;
 if(k==='min'){LIB.min=+t.value;render()}
 else if(k==='qlevel'){UI.qlevel=+t.value;UI.qz=null;dlgRender()}
 else if(k==='dscope'){DISC.aid=t.value;DISC.manualAid=!!t.value;DISC.q='';const q=$('#dq');if(q)q.value='';discList();discTarget()}
 else if(k==='das')DISC.as=t.value;
 else if(k==='dsel'){if(t.checked)DISC.sel.set(t.dataset.k,{n:t.dataset.n,aid:t.dataset.aid,x:DISC.sel.has(t.dataset.k)?DISC.sel.get(t.dataset.k).x:false});else DISC.sel.delete(t.dataset.k);
  const n=DISC.sel.size,b=$('#dadd');if(b){b.textContent=n?`Adicionar ${n} ao atlas`:'Adicionar';b.disabled=!n}}});
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('[data-lv]');if(b&&UI.cur){const o=$('#lvinfo');if(o)o.outerHTML=lvInfo(UI.cur,+b.dataset.lv)}});
document.addEventListener('focusin',e=>{const b=e.target.closest&&e.target.closest('[data-lv]');if(b&&UI.cur){const o=$('#lvinfo');if(o)o.outerHTML=lvInfo(UI.cur,+b.dataset.lv)}});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCmd();return}
 if(e.key==='Enter'&&e.target.id==='dfree'){e.preventDefault();discFree();return}
 const tg=e.target.tagName,typing=tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT';
 if($('#cmd').open){if(e.key==='ArrowDown'){e.preventDefault();CM.i=Math.min(CM.res.length-1,CM.i+1);cmdRows()}else if(e.key==='ArrowUp'){e.preventDefault();CM.i=Math.max(0,CM.i-1);cmdRows()}else if(e.key==='Enter'){e.preventDefault();cmdGo(CM.i)}return}
 if(e.key==='/'&&!typing&&!document.querySelector('dialog[open]')){e.preventDefault();openCmd();return}
 if(e.key==='Escape'&&UI.tab==='mapa'&&!document.querySelector('dialog[open]'))mapUp()});
let st=0;window.addEventListener('scroll',()=>{if(!st)st=requestAnimationFrame(()=>{st=0;scrollBar()})},{passive:true});
let rt=0;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(UI.tab==='mapa'){MAP.fit=1;renderMap()}},200)});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(TABN[h]&&h!==UI.tab)go(h)});
$('#dlg').addEventListener('close',()=>{UI.cur=null;UI.bridge=null});

/* ===== Início ===== */
async function startNexus(){
build([],[]);
const sharedState=await loadSharedState();readOnlyShared=!!sharedState;const saved=sharedState||load();
const safeAreas=(saved&&Array.isArray(saved.customAreas)?saved.customAreas:[]).filter(a=>a&&typeof a.dom==='string'&&typeof a.n==='string'&&a.id===a.dom+'/custom/'+slug(a.n));
const safeCustom=(saved&&Array.isArray(saved.custom)?saved.custom:[]).filter(c=>c&&typeof c.par==='string'&&typeof c.n==='string'&&c.id===c.par+'/'+slug(c.n));
build(safeCustom,safeAreas);
if(sharedState){sharedState.customAreas=safeAreas.filter(a=>ITEMS[a.id]&&ITEMS[a.id].custom);sharedState.custom=safeCustom.filter(c=>ITEMS[c.id]&&ITEMS[c.id].custom);const safeRecords={};Object.entries(sharedState.rec||{}).forEach(([id,r])=>{if(ITEMS[id]&&r&&['known','learning','goal'].includes(r.s))safeRecords[id]=r});sharedState.rec=safeRecords}
state=saved||defState();C=calc();
if(!saved)state.seen=ACH.filter(a=>a[3](C)).map(a=>a[0]);
{const h=location.hash.slice(1);go(!readOnlyShared&&TABN[h]?h:'perfil')}
}
startNexus();

// O bootstrap aguarda a API antes de decidir entre snapshot compartilhado e perfil local.
// Links curtos indisponíveis permanecem em modo somente leitura, sem fallback ao perfil local.
// A inicialização termina após a primeira renderização da rota solicitada.
