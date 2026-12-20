'use strict';
/* Quizzes por área do atlas. Cada pergunta: [enunciado, resposta certa, errada, errada, errada].
   A ordem das alternativas é embaralhada de forma estável pelo app. */
(function (root) {
const QUIZ = {
'Matemática': [
 ['Quanto vale a derivada de x² em relação a x?', '2x', 'x', 'x²/2', '2'],
 ['Qual é o determinante de uma matriz identidade 2×2?', '1', '0', '2', '-1'],
 ['Qual é o resultado de i² nos números complexos?', '-1', '1', 'i', '0']],
'Estatística e probabilidade': [
 ['Ao lançar um dado justo de 6 faces, qual a probabilidade de sair um número par?', '1/2', '1/3', '1/6', '2/3'],
 ['Qual medida é menos afetada por valores extremos (outliers)?', 'Mediana', 'Média', 'Amplitude', 'Soma'],
 ['O que o valor-p mede em um teste de hipóteses?', 'Quão incomum seria o resultado se a hipótese nula fosse verdadeira', 'A probabilidade de a hipótese nula ser verdadeira', 'O tamanho do efeito', 'A média da amostra']],
'Lógica e fundamentos': [
 ['A proposição "P e Q" só é verdadeira quando...', 'P e Q são ambas verdadeiras', 'P é verdadeira', 'Q é verdadeira', 'pelo menos uma é verdadeira'],
 ['Qual é a negação de "todos os gatos são pretos"?', 'Existe um gato que não é preto', 'Nenhum gato é preto', 'Todos os gatos são brancos', 'Existe um gato preto'],
 ['Em um conjunto, quantos elementos tem a união de {1,2} com {2,3}?', '3', '4', '2', '1']],
'Modelagem e dados': [
 ['Qual gráfico é mais indicado para mostrar a evolução de um valor ao longo do tempo?', 'Gráfico de linhas', 'Gráfico de pizza', 'Mapa de árvore', 'Gráfico de dispersão sem eixo de tempo'],
 ['O que a pesquisa operacional busca?', 'Decidir da melhor forma possível diante de recursos limitados', 'Operar máquinas em fábricas', 'Prever o clima', 'Traduzir textos'],
 ['Em um modelo, o que é uma variável?', 'Uma quantidade que pode assumir valores diferentes', 'Uma constante universal', 'Um erro de cálculo', 'Uma unidade de medida']],
'Física': [
 ['Qual é a unidade de força no Sistema Internacional?', 'Newton', 'Joule', 'Watt', 'Pascal'],
 ['O que diz a primeira lei de Newton (inércia)?', 'Sem força resultante, um corpo mantém seu estado de repouso ou de movimento retilíneo uniforme', 'Força é igual a massa vezes aceleração', 'Toda ação tem uma reação igual e oposta', 'A energia nunca se perde'],
 ['Aproximadamente, qual é a velocidade da luz no vácuo?', '300 000 km/s', '3 000 km/s', '30 000 km/s', '1 000 000 km/s']],
'Química': [
 ['Qual é a fórmula química da água?', 'H₂O', 'CO₂', 'O₂', 'HO'],
 ['Qual valor de pH indica uma solução neutra a 25 °C?', '7', '0', '14', '1'],
 ['Qual é o símbolo químico do sódio?', 'Na', 'S', 'So', 'Sd']],
'Biologia': [
 ['Qual organela é a principal responsável pela produção de energia (ATP) nas células?', 'Mitocôndria', 'Ribossomo', 'Lisossomo', 'Complexo de Golgi'],
 ['Qual molécula guarda a informação genética na maioria dos seres vivos?', 'DNA', 'ATP', 'Glicose', 'Colesterol'],
 ['Quem propôs a evolução por seleção natural?', 'Charles Darwin', 'Gregor Mendel', 'Louis Pasteur', 'Carl Linnaeus']],
'Astronomia': [
 ['Qual é a estrela mais próxima da Terra?', 'O Sol', 'Proxima Centauri', 'Sirius', 'Betelgeuse'],
 ['Qual planeta do Sistema Solar é o maior?', 'Júpiter', 'Saturno', 'Netuno', 'Terra'],
 ['O que é um ano-luz?', 'A distância que a luz percorre em um ano', 'O tempo que a Terra leva para orbitar o Sol', 'Uma unidade de brilho', 'A idade de uma estrela']],
'Radiação': [
 ['Qual dessas radiações é ionizante?', 'Raios gama', 'Ondas de rádio', 'Luz visível', 'Micro-ondas de um forno'],
 ['O que é a meia-vida de um elemento radioativo?', 'O tempo para que metade dos átomos decaia', 'O tempo para que todos os átomos decaiam', 'A metade da energia emitida', 'O tempo de armazenamento seguro'],
 ['Qual radiação do Sol é a principal responsável pela queimadura de pele?', 'Ultravioleta', 'Infravermelha', 'Ondas de rádio', 'Luz verde']],
'Geologia': [
 ['Como se chamam as rochas formadas pelo resfriamento do magma?', 'Ígneas', 'Sedimentares', 'Metamórficas', 'Fósseis'],
 ['O que a tectônica de placas explica?', 'O movimento dos blocos da litosfera, terremotos e vulcões', 'As marés', 'As estações do ano', 'A formação das nuvens'],
 ['A escala Mohs mede...', 'A dureza dos minerais', 'A intensidade de terremotos', 'A idade das rochas', 'A densidade do magma']],
'Paleontologia': [
 ['O que é um fóssil?', 'Vestígio ou resto de um ser vivo preservado em rocha', 'Qualquer rocha antiga', 'Um mineral raro', 'Um osso recente'],
 ['Qual grupo de animais foi extinto há cerca de 66 milhões de anos, exceto as aves?', 'Dinossauros', 'Mamíferos', 'Répteis marinhos atuais', 'Peixes'],
 ['Por que fósseis ajudam a datar camadas de rocha?', 'Certas espécies viveram só em determinadas épocas', 'Porque fósseis emitem radiação', 'Porque são sempre do mesmo tamanho', 'Porque só existem em rochas ígneas']],
'Clima e oceanos': [
 ['Qual gás é o principal responsável pelo aumento do efeito estufa causado pela atividade humana?', 'Dióxido de carbono (CO₂)', 'Oxigênio', 'Nitrogênio', 'Hélio'],
 ['O que causa as marés?', 'Principalmente a atração gravitacional da Lua e do Sol', 'Os ventos fortes', 'A rotação dos peixes', 'As correntes de rios'],
 ['O que é o El Niño?', 'Aquecimento anormal das águas do Pacífico equatorial', 'Uma tempestade de areia', 'Uma corrente fria do Atlântico', 'Um tipo de vulcão submarino']],
'Ecologia': [
 ['O que é uma cadeia alimentar?', 'A sequência de quem serve de alimento a quem em um ecossistema', 'Uma lista de espécies ameaçadas', 'Um tipo de clima', 'Uma rede de rios'],
 ['Qual bioma brasileiro tem maior biodiversidade de espécies conhecidas?', 'Amazônia', 'Pampa', 'Caatinga', 'Pantanal'],
 ['O que são produtores em um ecossistema?', 'Seres que produzem o próprio alimento, como plantas', 'Animais caçadores', 'Decompositores', 'Fungos parasitas']],
'Anatomia e fisiologia': [
 ['Qual órgão bombeia o sangue pelo corpo?', 'Coração', 'Fígado', 'Pulmão', 'Rim'],
 ['Qual é o maior osso do corpo humano?', 'Fêmur', 'Tíbia', 'Úmero', 'Costela'],
 ['Onde ocorrem as trocas gasosas nos pulmões?', 'Nos alvéolos', 'Nos brônquios', 'Na traqueia', 'Na laringe']],
'Medicina': [
 ['Para que serve a semiologia médica?', 'Reconhecer sinais e sintomas para chegar a um diagnóstico', 'Produzir medicamentos', 'Operar pacientes', 'Organizar hospitais'],
 ['Qual a diferença entre sinal e sintoma?', 'Sinal é observado por outra pessoa; sintoma é relatado pelo paciente', 'São a mesma coisa', 'Sinal é sempre grave', 'Sintoma só aparece em exames'],
 ['No suporte básico de vida, o que se faz ao encontrar alguém inconsciente e sem respirar?', 'Chamar socorro e iniciar compressões torácicas', 'Dar água', 'Levantar a pessoa', 'Esperar acordar sozinha']],
'Nutrição': [
 ['Qual macronutriente é a principal fonte de energia do corpo?', 'Carboidratos', 'Vitaminas', 'Minerais', 'Água'],
 ['Qual nutriente é essencial para construir e reparar tecidos?', 'Proteínas', 'Fibras', 'Sal', 'Açúcar simples'],
 ['Fibras alimentares ajudam principalmente...', 'No funcionamento do intestino', 'A fortalecer os ossos', 'A produzir hormônios', 'A aumentar a pressão']],
'Saúde coletiva': [
 ['O que estuda a epidemiologia?', 'A distribuição e as causas das doenças em populações', 'A anatomia dos órgãos', 'O preparo de medicamentos', 'A mente humana'],
 ['O que é imunidade coletiva (de rebanho)?', 'Proteção indireta de quem não está imune quando grande parte da população está', 'Vacina para animais', 'Isolamento total', 'Remédio para todos'],
 ['O que é uma pandemia?', 'Doença com disseminação em vários países ou continentes', 'Doença restrita a uma cidade', 'Doença sem cura', 'Doença não contagiosa']],
'Farmácia': [
 ['O que estuda a farmacocinética?', 'O que o corpo faz com o medicamento: absorção, distribuição, metabolismo e excreção', 'O que o medicamento faz no corpo', 'O sabor dos remédios', 'O preço dos remédios'],
 ['O que significa a sigla "genérico" para um medicamento?', 'Mesmo princípio ativo e eficácia do medicamento de referência, vendido pelo nome do princípio ativo', 'Remédio sem princípio ativo', 'Remédio sem regulação', 'Remédio apenas natural'],
 ['Por que é importante ler a bula e respeitar o horário das doses?', 'Para manter a concentração adequada no corpo e evitar efeitos adversos', 'Porque o horário é só sugestão', 'Para aumentar o sabor', 'Porque dobrar a dose acelera a cura']],
'Enfermagem': [
 ['Qual é o primeiro passo para evitar infecções antes de cuidar de um paciente?', 'Higienizar as mãos', 'Calçar luvas sem lavar as mãos', 'Usar perfume', 'Trocar de roupa'],
 ['Qual é a faixa aproximada da frequência cardíaca de repouso em adultos?', '60 a 100 batimentos por minuto', '10 a 30', '120 a 180', '200 a 250'],
 ['O que significa a regra dos "certos" na administração de medicamentos?', 'Conferir paciente, medicamento, dose, via e horário corretos', 'Dar o remédio sempre no mesmo horário', 'Aplicar a mesma dose a todos', 'Confiar só na memória']],
'Eletrônica e elétrica': [
 ['Qual lei relaciona tensão, corrente e resistência (V = R·I)?', 'Lei de Ohm', 'Lei de Newton', 'Lei de Hooke', 'Lei de Faraday'],
 ['Qual é a unidade de resistência elétrica?', 'Ohm', 'Volt', 'Ampère', 'Watt'],
 ['Um capacitor serve principalmente para...', 'Armazenar energia em um campo elétrico', 'Converter luz em energia', 'Aumentar a resistência', 'Medir temperatura']],
'Mecânica e materiais': [
 ['O que mede a resistência dos materiais ao estudar uma viga?', 'Quanto ela suporta de carga sem romper ou deformar demais', 'Sua cor', 'Seu preço', 'Seu comprimento apenas'],
 ['Qual propriedade descreve a capacidade de um material voltar à forma original após ser deformado?', 'Elasticidade', 'Dureza', 'Condutividade', 'Densidade'],
 ['O que é torque?', 'A tendência de uma força de produzir rotação', 'A velocidade de um motor', 'A massa de uma peça', 'A temperatura de uma engrenagem']],
'Automação': [
 ['O que significa a sigla CLP na indústria?', 'Controlador Lógico Programável', 'Circuito Linear Paralelo', 'Controle de Linha de Produção', 'Computador de Longo Prazo'],
 ['No controle de processos, o que faz um sensor?', 'Mede uma grandeza do ambiente', 'Move uma peça', 'Guarda energia', 'Aquece o sistema'],
 ['O que é um atuador?', 'Um dispositivo que transforma um comando em ação, como um motor', 'Um sensor de temperatura', 'Uma bateria', 'Um programa de computador']],
'Civil e ambiental': [
 ['Qual elemento da construção resiste muito bem à compressão e é combinado com aço no concreto armado?', 'Concreto', 'Madeira seca', 'Vidro', 'Papelão'],
 ['Para que serve o saneamento básico?', 'Garantir água tratada, esgoto e destino adequado ao lixo', 'Embelezar ruas', 'Gerar energia', 'Controlar o trânsito'],
 ['O que é uma fundação?', 'A parte da estrutura que transmite o peso da obra ao solo', 'A pintura final', 'O telhado', 'A mobília']],
'Fluidos e aerodinâmica': [
 ['O que o princípio de Bernoulli relaciona em um fluido em movimento?', 'Pressão, velocidade e altura', 'Cor e temperatura', 'Massa e carga elétrica', 'Preço e volume'],
 ['Quais são as duas forças aerodinâmicas principais que atuam em uma asa?', 'Sustentação e arrasto', 'Peso e massa', 'Atrito e inércia', 'Tensão e compressão'],
 ['O que o número de Reynolds ajuda a prever?', 'Se o escoamento será laminar ou turbulento', 'A temperatura do fluido', 'A cor do fluido', 'O peso do objeto']],
'Programação': [
 ['O que um laço (loop) faz em um programa?', 'Repete um bloco de instruções', 'Apaga o código', 'Guarda um arquivo', 'Desenha uma tela'],
 ['Qual estrutura de dados segue a regra "o primeiro a entrar é o primeiro a sair"?', 'Fila', 'Pilha', 'Árvore', 'Grafo'],
 ['Para que serve o controle de versão, como o Git?', 'Registrar o histórico de mudanças do código', 'Compilar o programa', 'Acelerar a internet', 'Criar imagens']],
'Inteligência artificial': [
 ['O que é aprendizado supervisionado?', 'Treinar um modelo com exemplos que já têm a resposta correta', 'Aprender sem nenhum dado', 'Ensinar um robô a andar', 'Copiar um programa pronto'],
 ['O que é overfitting?', 'Quando o modelo decora o treino e generaliza mal para dados novos', 'Quando o modelo é pequeno demais', 'Quando falta energia', 'Quando os dados são apagados'],
 ['Qual é a função de uma rede neural artificial?', 'Aprender padrões ajustando pesos entre camadas de unidades', 'Armazenar arquivos', 'Conectar computadores à internet', 'Desenhar interfaces']],
'Sistemas e redes': [
 ['O que o protocolo HTTPS adiciona ao HTTP?', 'Criptografia da comunicação', 'Mais velocidade', 'Mais cores', 'Armazenamento'],
 ['Para que serve um endereço IP?', 'Identificar um dispositivo em uma rede', 'Guardar senhas', 'Aumentar o sinal de Wi-Fi', 'Gerar imagens'],
 ['O que é um banco de dados relacional?', 'Dados organizados em tabelas ligadas por chaves', 'Um tipo de planilha de cores', 'Um servidor de e-mail', 'Um antivírus']],
'Interfaces e produto': [
 ['O que significa UX?', 'Experiência do usuário', 'Interface unificada', 'Código universal', 'Extensão de usuário'],
 ['Por que testar um protótipo com pessoas reais?', 'Para descobrir problemas antes de construir o produto final', 'Para aumentar o preço', 'Para esconder falhas', 'Porque protótipos não podem ser vistos por usuários'],
 ['Qual prática ajuda a tornar um site acessível a pessoas com deficiência visual?', 'Texto alternativo em imagens e bom contraste', 'Usar apenas imagens sem texto', 'Remover o foco do teclado', 'Usar letras muito pequenas']],
'Filosofia': [
 ['Quem é conhecido pela frase "só sei que nada sei"?', 'Sócrates', 'Platão', 'Descartes', 'Nietzsche'],
 ['O que estuda a epistemologia?', 'A natureza e os limites do conhecimento', 'A moral das ações', 'A beleza da arte', 'A origem das palavras'],
 ['Qual a ideia central do estoicismo?', 'Focar no que está sob nosso controle e aceitar o resto com serenidade', 'Buscar prazer a qualquer custo', 'Negar a existência do mundo', 'Obedecer sempre à maioria']],
'História': [
 ['Em que ano ocorreu a Proclamação da República no Brasil?', '1889', '1822', '1500', '1964'],
 ['Qual evento é considerado o marco do início da Idade Contemporânea?', 'A Revolução Francesa', 'A queda de Roma', 'A descoberta da América', 'A invenção da escrita'],
 ['O que foi a Revolução Industrial?', 'A transição para a produção em máquinas e fábricas', 'Uma guerra entre países', 'Um tratado de paz', 'A invenção da agricultura']],
'Sociedade e cultura': [
 ['O que estuda a antropologia?', 'A diversidade humana, suas culturas e modos de vida', 'Os astros', 'A economia de mercado', 'As rochas'],
 ['O que é cultura em sentido amplo nas ciências sociais?', 'O conjunto de saberes, costumes, valores e práticas de um grupo', 'Apenas as artes eruditas', 'Apenas a escola', 'Somente tradições antigas'],
 ['O que é etnocentrismo?', 'Julgar outras culturas tendo a própria como padrão', 'Estudar vários povos com respeito', 'Defender a igualdade', 'Viajar por muitos países']],
'Direito e política': [
 ['Qual documento é a lei máxima do Brasil?', 'A Constituição Federal', 'O Código Civil', 'O Estatuto da Criança', 'A CLT'],
 ['Quais são os três Poderes da República no Brasil?', 'Executivo, Legislativo e Judiciário', 'Federal, estadual e municipal', 'Civil, penal e militar', 'Presidente, ministro e juiz'],
 ['O que são direitos humanos?', 'Direitos básicos de todas as pessoas, independentemente de origem ou condição', 'Direitos só dos cidadãos de um país', 'Leis de trânsito', 'Normas de empresas']],
'Sistema judiciário': [
 ['Qual tribunal brasileiro é o guardião da Constituição?', 'Supremo Tribunal Federal (STF)', 'Superior Tribunal de Justiça (STJ)', 'Tribunal Superior Eleitoral', 'Tribunal de Contas da União'],
 ['Qual é o papel do Ministério Público?', 'Defender a ordem jurídica, o interesse público e os direitos coletivos', 'Julgar processos', 'Redigir leis', 'Defender sempre o réu'],
 ['Onde fica a Corte Internacional de Justiça, órgão judicial principal da ONU?', 'Haia, nos Países Baixos', 'Genebra', 'Nova York', 'Bruxelas']],
'Economia': [
 ['O que é inflação?', 'O aumento geral e contínuo dos preços', 'A queda dos preços', 'O aumento dos salários apenas', 'A troca de moedas'],
 ['O que a lei da oferta e da demanda diz, em geral?', 'O preço tende a subir quando a demanda supera a oferta', 'O preço nunca muda', 'O governo fixa todos os preços', 'A oferta não depende do preço'],
 ['O que é o PIB?', 'O valor de bens e serviços finais produzidos em um país em um período', 'A dívida pública', 'O total de impostos', 'A população ativa']],
'Finanças': [
 ['O que são juros compostos?', 'Juros calculados sobre o valor inicial mais os juros já acumulados', 'Juros que não mudam', 'Juros só sobre o valor inicial', 'Uma taxa de câmbio'],
 ['Por que diversificar investimentos?', 'Para reduzir o risco de depender de um único ativo', 'Para garantir lucro', 'Para pagar menos impostos sempre', 'Porque é obrigatório'],
 ['O que é uma reserva de emergência?', 'Dinheiro guardado de fácil acesso para imprevistos', 'Um empréstimo', 'Um investimento de alto risco', 'Uma dívida parcelada']],
'Contabilidade': [
 ['O que o balanço patrimonial mostra?', 'Ativos, passivos e patrimônio líquido em uma data', 'O lucro de cada dia', 'A lista de clientes', 'A folha de ponto'],
 ['Na equação contábil básica, ativo é igual a...', 'Passivo mais patrimônio líquido', 'Receita menos despesa', 'Caixa mais estoque apenas', 'Passivo menos patrimônio líquido'],
 ['O que é custo fixo?', 'Custo que não varia com o volume produzido no curto prazo, como o aluguel', 'Custo que dobra a cada venda', 'Custo de matéria-prima', 'Custo de comissão']],
'Negócios': [
 ['O que é uma proposta de valor?', 'A razão pela qual o cliente escolheria seu produto ou serviço', 'O preço de venda', 'O logotipo da empresa', 'O número de funcionários'],
 ['O que é um MVP no empreendedorismo?', 'Uma versão mínima do produto para validar a ideia com clientes', 'O melhor vendedor do ano', 'Um tipo de contrato', 'Um investidor'],
 ['O que é o "funil de vendas"?', 'As etapas pelas quais um potencial cliente passa até comprar', 'Um tipo de embalagem', 'Um relatório fiscal', 'Uma ferramenta de corte']],
'Idiomas': [
 ['Qual é o idioma com mais falantes nativos no mundo?', 'Mandarim', 'Inglês', 'Espanhol', 'Hindi'],
 ['Qual técnica ajuda a fixar vocabulário de longo prazo?', 'Repetição espaçada', 'Ler a lista uma única vez', 'Traduzir tudo palavra por palavra', 'Evitar falar'],
 ['O que são falsos cognatos?', 'Palavras parecidas entre idiomas com significados diferentes', 'Palavras iguais com mesmo significado', 'Palavras inventadas', 'Siglas']],
'Escrita': [
 ['O que um bom parágrafo costuma ter?', 'Uma ideia central desenvolvida com clareza', 'Muitos assuntos misturados', 'Apenas uma frase longa', 'Somente perguntas'],
 ['Qual é a função da revisão de texto?', 'Corrigir erros e melhorar clareza e coesão', 'Aumentar o número de palavras', 'Mudar o tema', 'Traduzir para outro idioma'],
 ['Em uma narrativa, o que é o conflito?', 'O problema ou tensão que move a história', 'O título', 'O final feliz', 'O nome do autor']],
'Fala e persuasão': [
 ['Segundo a retórica clássica, o que é o ethos?', 'A credibilidade de quem fala', 'A emoção da plateia', 'A lógica do argumento', 'O ritmo da fala'],
 ['Qual prática melhora uma apresentação em público?', 'Ensaiar e adaptar a fala à plateia', 'Ler o slide palavra por palavra', 'Falar sem pausas', 'Evitar contato visual'],
 ['O que é storytelling?', 'Usar uma narrativa para transmitir uma ideia de forma memorável', 'Contar piadas sem objetivo', 'Ler contratos', 'Falar rápido']],
'Tradução e semiótica': [
 ['O que estuda a semiótica?', 'Os signos e a produção de sentido', 'Os sons da fala apenas', 'Os números', 'As rochas'],
 ['Por que a tradução literal palavra por palavra costuma falhar?', 'Porque idiomas têm expressões e estruturas próprias', 'Porque palavras não existem em outros idiomas', 'Porque é proibida', 'Porque só funciona com máquinas'],
 ['O que é uma legenda de vídeo bem feita?', 'Curta, sincronizada e fácil de ler no tempo de tela', 'Muito longa e detalhada', 'Sem pontuação', 'Com fonte minúscula']],
'Gramática': [
 ['Qual é a classe gramatical de "rapidamente"?', 'Advérbio', 'Adjetivo', 'Substantivo', 'Preposição'],
 ['Qual frase usa a crase corretamente?', 'Fui à escola.', 'Vou à pé.', 'Ele chegou à ontem.', 'Falei à ele.'],
 ['Qual é o sujeito em "Os alunos chegaram cedo"?', 'Os alunos', 'chegaram', 'cedo', 'Os']],
'Literatura': [
 ['Quem escreveu "Dom Casmurro"?', 'Machado de Assis', 'José de Alencar', 'Clarice Lispector', 'Graciliano Ramos'],
 ['Quem escreveu "Os Lusíadas"?', 'Luís de Camões', 'Fernando Pessoa', 'Eça de Queirós', 'Miguel de Cervantes'],
 ['Quantos versos tem um soneto tradicional?', '14', '10', '12', '16']],
'Música': [
 ['Quantas notas tem a escala diatônica maior (sem repetir a oitava)?', '7', '5', '8', '12'],
 ['O que indica a fórmula de compasso 4/4?', 'Quatro tempos por compasso', 'Quatro compassos por música', 'Quatro notas por acorde', 'Quatro instrumentos'],
 ['Quais são as notas de um acorde de Dó maior?', 'Dó, Mi e Sol', 'Dó, Ré e Mi', 'Dó, Fá e Lá', 'Dó, Sol e Si bemol']],
'Design': [
 ['Quais são as cores primárias no modelo aditivo (luz)?', 'Vermelho, verde e azul', 'Vermelho, amarelo e azul', 'Ciano, magenta e amarelo', 'Preto, branco e cinza'],
 ['O que é hierarquia visual?', 'Organizar elementos para guiar o olhar do mais ao menos importante', 'Usar todas as cores possíveis', 'Alinhar tudo ao centro', 'Usar só uma fonte minúscula'],
 ['O que é kerning em tipografia?', 'O ajuste de espaço entre pares de letras', 'A altura da linha', 'O peso da fonte', 'O tipo de papel']],
'Artes visuais': [
 ['Quais são as três cores primárias no modelo tradicional de pigmentos?', 'Vermelho, amarelo e azul', 'Vermelho, verde e azul', 'Preto, branco e cinza', 'Laranja, verde e roxo'],
 ['O que é perspectiva no desenho?', 'Técnica para representar profundidade em superfície plana', 'Um tipo de tinta', 'Um estilo de moldura', 'Uma escala de cinza'],
 ['O que a regra dos terços ajuda a fazer em fotografia?', 'Compor a imagem de forma equilibrada', 'Aumentar a velocidade do obturador', 'Reduzir ruído', 'Trocar a lente']],
'Arquitetura': [
 ['O que é um projeto arquitetônico?', 'O conjunto de desenhos e especificações que orienta uma obra', 'Um contrato de aluguel', 'Uma maquete apenas', 'Um tipo de cimento'],
 ['O que é urbanismo?', 'O estudo e o planejamento das cidades', 'A decoração de interiores', 'A construção de pontes', 'A criação de jardins'],
 ['O que significa arquitetura sustentável?', 'Reduzir o impacto ambiental e o consumo de recursos ao longo da vida da obra', 'Usar só materiais caros', 'Construir sempre em madeira', 'Evitar janelas']],
'Pedagogia': [
 ['O que é avaliação formativa?', 'Acompanhar o aprendizado ao longo do processo para ajustar o ensino', 'Uma prova única no fim do ano', 'Um castigo', 'Um ranking de turmas'],
 ['O que é um plano de aula?', 'O roteiro de objetivos, atividades e avaliação de uma aula', 'A lista de presença', 'O calendário escolar', 'O regimento da escola'],
 ['O que é educação inclusiva?', 'Garantir aprendizagem e participação de todos, com apoio às diferenças', 'Separar alunos por desempenho', 'Ensinar só os mais rápidos', 'Dispensar adaptações']],
'Pesquisa': [
 ['O que é uma hipótese?', 'Uma explicação provisória que pode ser testada', 'Um resultado já comprovado', 'Uma citação', 'Um título'],
 ['Para que serve uma revisão de literatura?', 'Mapear o que já se sabe sobre o tema antes de pesquisar', 'Aumentar o número de páginas', 'Esconder as fontes', 'Substituir a metodologia'],
 ['Por que citar as fontes em um trabalho?', 'Para dar crédito e permitir a verificação das informações', 'Para encher o texto', 'Por estética', 'Para evitar a revisão']],
'Divulgação': [
 ['Qual é o objetivo da divulgação científica?', 'Tornar o conhecimento científico compreensível ao público', 'Escrever artigos só para especialistas', 'Vender produtos', 'Substituir a pesquisa'],
 ['Qual cuidado ajuda a evitar desinformação ao divulgar ciência?', 'Checar fontes confiáveis e indicar incertezas', 'Exagerar os resultados', 'Omitir referências', 'Usar só títulos chamativos'],
 ['Qual recurso ajuda a explicar dados ao público?', 'Gráficos claros com título e legenda', 'Tabelas enormes sem rótulos', 'Siglas sem explicação', 'Texto técnico longo']],
'Culinária': [
 ['O que é a reação de Maillard?', 'A reação que dá cor e sabor a alimentos dourados, como pão e carne', 'O processo de fermentação', 'O congelamento de alimentos', 'A evaporação da água'],
 ['Qual fermento biológico faz o pão crescer?', 'Leveduras', 'Sal', 'Açúcar refinado', 'Vinagre'],
 ['Por que se deve deixar a carne descansar depois de assada?', 'Para os sucos se redistribuírem e a carne ficar mais suculenta', 'Para esfriar totalmente', 'Para encolher', 'Porque o sabor some se cortada logo']],
'Casa e jardim': [
 ['O que significa "poda" em jardinagem?', 'Cortar partes da planta para controlar crescimento e saúde', 'Regar em excesso', 'Trocar o vaso', 'Adubar com sal'],
 ['Antes de mexer na parte elétrica de uma tomada, o que se deve fazer?', 'Desligar o disjuntor correspondente', 'Molhar as mãos', 'Usar fita adesiva', 'Nada, é seguro'],
 ['Para que serve o adubo?', 'Fornecer nutrientes às plantas', 'Matar pragas apenas', 'Aumentar a luz', 'Tirar a água do solo']],
'Sobrevivência': [
 ['Qual é a regra geral das prioridades de sobrevivência em ambientes hostis?', 'Abrigo, água, fogo e alimento, nessa ordem de urgência típica', 'Alimento primeiro, depois todo o resto', 'Diversão e conforto', 'Caminhar sem rumo'],
 ['O que fazer ao se perder em uma trilha?', 'Parar, manter a calma e avaliar a situação antes de se mover', 'Correr para qualquer lado', 'Gritar até a exaustão sem plano', 'Beber água de poças sem tratar'],
 ['Como a bússola ajuda na orientação?', 'A agulha aponta para o norte magnético', 'Mede a altitude', 'Indica o horário', 'Mostra o clima']],
'Veículos e pilotagem': [
 ['O que significa direção defensiva?', 'Dirigir antecipando riscos e erros dos outros para evitar acidentes', 'Dirigir em alta velocidade para chegar logo', 'Dirigir só à noite', 'Buzinar em todos os cruzamentos'],
 ['Por que usar capacete ao pilotar uma moto?', 'Reduz muito o risco de lesões graves na cabeça', 'Melhora o desempenho do motor', 'Evita multas de estacionamento', 'É apenas um acessório'],
 ['Qual a distância de segurança básica a manter do veículo da frente?', 'A suficiente para frear sem colidir, em geral cerca de 2 a 3 segundos', 'Colado, para economizar combustível', 'Uma distância fixa de 1 metro', 'Não há distância recomendada']],
'Costura e alfaiataria': [
 ['O que é uma barra em uma peça de roupa?', 'A dobra feita na borda do tecido para acabamento', 'O botão', 'O zíper', 'O forro'],
 ['O que é a modelagem na confecção?', 'A criação dos moldes que serão usados para cortar o tecido', 'A lavagem do tecido', 'O estampar do tecido', 'A venda da roupa'],
 ['Por que se passa o ferro durante a costura (passar a ferro cada etapa)?', 'Para marcar e assentar as costuras e dar acabamento profissional', 'Para encolher a linha', 'Para esquentar a agulha', 'Para colorir o tecido']],
'Condicionamento': [
 ['Qual é a principal função do aquecimento antes do treino?', 'Preparar músculos e articulações para o esforço', 'Cansar o corpo', 'Substituir o treino', 'Aumentar o peso'],
 ['O que é sobrecarga progressiva?', 'Aumentar aos poucos o estímulo do treino para continuar evoluindo', 'Treinar sempre com a mesma carga', 'Treinar só um dia por mês', 'Evitar descanso'],
 ['Por que o descanso é parte do treino?', 'É quando o corpo se recupera e se adapta ao esforço', 'Porque treinar é proibido todo dia', 'Porque músculos crescem durante a atividade', 'Não é importante']],
'Artes do movimento': [
 ['De que país vem o judô?', 'Japão', 'Brasil', 'China', 'Tailândia'],
 ['Qual arte marcial brasileira mistura luta, dança e música?', 'Capoeira', 'Jiu-jitsu', 'Muay thai', 'Karatê'],
 ['O que a prática de ioga costuma trabalhar?', 'Flexibilidade, respiração e equilíbrio', 'Apenas força máxima', 'Velocidade de corrida', 'Reflexos de tiro']],
'Coordenação e sentidos': [
 ['O que é propriocepção?', 'A percepção da posição e movimento do próprio corpo', 'O sentido do olfato', 'A audição', 'A sensação de fome'],
 ['O que a ambidestria desenvolve?', 'Habilidade com ambas as mãos', 'Apenas a mão dominante', 'Velocidade de leitura', 'Memória de longo prazo'],
 ['Qual atividade ajuda a treinar o equilíbrio?', 'Ficar em um pé só com olhos abertos e depois fechados', 'Ficar sentado por horas', 'Dormir pouco', 'Ouvir música alta']],
'Biomecânica': [
 ['O que estuda a biomecânica?', 'Os movimentos do corpo aplicando princípios da mecânica', 'Apenas os ossos', 'A química dos músculos', 'A genética do atleta'],
 ['Por que agachar mantendo a coluna neutra é recomendado?', 'Distribui melhor a carga e reduz o risco de lesão', 'Para parecer mais alto', 'Porque a coluna não precisa de curvas', 'Para diminuir a respiração'],
 ['O que é uma alavanca no corpo humano?', 'Um osso que gira em torno de uma articulação sob ação de um músculo', 'Uma ferramenta de academia', 'Um tipo de tendão', 'Um órgão']],
'Psicologia': [
 ['O que estuda a psicologia cognitiva?', 'Processos como atenção, memória e raciocínio', 'Apenas os sonhos', 'Doenças do corpo', 'Economia doméstica'],
 ['O que é viés de confirmação?', 'Tendência de buscar informações que confirmam o que já acreditamos', 'Medo de falar em público', 'Erro de cálculo', 'Falta de memória'],
 ['Quem é conhecido como pai da psicanálise?', 'Sigmund Freud', 'Carl Rogers', 'B. F. Skinner', 'Jean Piaget']],
'Aprendizagem': [
 ['O que é prática de recuperação (testar-se)?', 'Tentar lembrar o conteúdo sem consultar, para fortalecer a memória', 'Reler o texto várias vezes sem pausa', 'Copiar o livro', 'Estudar só na véspera'],
 ['O que é repetição espaçada?', 'Revisar o conteúdo em intervalos crescentes de tempo', 'Revisar tudo em uma única noite', 'Nunca revisar', 'Revisar só os erros de ontem'],
 ['O que descreve o método Feynman?', 'Explicar o assunto com palavras simples para achar lacunas de entendimento', 'Decorar fórmulas sem entender', 'Estudar em grupo sem falar', 'Ler rápido sem anotar']],
'Emoções': [
 ['O que é inteligência emocional?', 'Capacidade de reconhecer e lidar com as próprias emoções e as dos outros', 'Ter alto QI', 'Nunca sentir raiva', 'Esconder o que sente'],
 ['Qual prática ajuda a regular emoções fortes no momento?', 'Respirar fundo e nomear o que está sentindo', 'Agir imediatamente sem pensar', 'Ignorar totalmente', 'Culpar os outros'],
 ['O que é resiliência?', 'Capacidade de se adaptar e se recuperar diante de adversidades', 'Evitar todos os problemas', 'Força física', 'Ser sempre otimista']],
'Autoconhecimento': [
 ['Para que serve o diário reflexivo?', 'Registrar pensamentos e padrões para entender a si mesmo', 'Contar fofocas', 'Substituir a terapia', 'Treinar caligrafia apenas'],
 ['O que são valores pessoais?', 'Princípios que orientam suas escolhas e o que importa para você', 'Preços de produtos', 'Hábitos de consumo', 'Notas escolares'],
 ['Qual pergunta ajuda a revelar valores pessoais?', 'O que é importante para mim, mesmo sem reconhecimento?', 'O que os outros querem que eu faça?', 'Como ganhar mais curtidas?', 'Qual é a moda do momento?']],
'Práticas contemplativas': [
 ['No mindfulness, para onde se costuma direcionar a atenção?', 'Para o momento presente, como a respiração ou as sensações', 'Para o futuro distante', 'Para problemas passados', 'Para a televisão'],
 ['O que fazer quando a mente divaga durante a meditação?', 'Perceber e voltar gentilmente ao foco', 'Desistir de vez', 'Se criticar', 'Forçar a mente a ficar vazia'],
 ['Qual a duração adequada para quem está começando a meditar?', 'Poucos minutos por dia, com regularidade', 'Três horas seguidas', 'Uma vez por ano', 'Só durante o sono']],
'Tradições e sentido': [
 ['Qual a ideia central do estoicismo sobre emoções?', 'Não controlamos os fatos, mas podemos governar nossos julgamentos', 'Devemos eliminar todas as emoções', 'Tudo é destino sem escolha', 'Prazer é o único bem'],
 ['O que estudam as religiões comparadas?', 'Semelhanças e diferenças entre tradições religiosas', 'Apenas uma religião', 'A economia das igrejas', 'Os astros'],
 ['O que é uma pergunta de sentido?', 'Uma reflexão sobre propósito e significado da vida', 'Uma pergunta de múltipla escolha', 'Uma dúvida de gramática', 'Um problema de matemática']],
'Ética de vida': [
 ['O que é ética?', 'Reflexão sobre o que é certo e errado e como agir bem', 'Uma lei específica', 'Uma religião', 'Um tipo de profissão'],
 ['Qual a prática da gratidão?', 'Reconhecer e valorizar o que se tem e o que os outros fazem por nós', 'Reclamar do que falta', 'Comparar-se aos outros', 'Ignorar o que é bom'],
 ['O que é propósito pessoal?', 'Uma direção de vida que dá sentido às suas escolhas', 'Uma meta de vendas', 'Um emprego estável', 'Uma obrigação social']],
'Quântica e materiais': [
 ['O que é um qubit?', 'A unidade de informação quântica, que pode estar em superposição de 0 e 1', 'Um tipo de bateria', 'Um chip comum de celular', 'Uma medida de memória RAM'],
 ['O que significa "nano" em nanotecnologia?', 'Escala de bilionésimos de metro', 'Escala de milésimos de metro', 'Escala de milhões de metros', 'Escala de quilômetros'],
 ['O grafeno é formado por...', 'Uma camada de átomos de carbono em rede hexagonal', 'Átomos de silício', 'Uma liga de ferro', 'Moléculas de água']],
'Biotecnologia': [
 ['O que a ferramenta CRISPR permite?', 'Editar trechos específicos do DNA', 'Fotografar células', 'Medir a pressão arterial', 'Sintetizar combustível'],
 ['O que é biologia sintética?', 'Projetar e construir sistemas biológicos novos ou redesenhar os existentes', 'Estudar fósseis', 'Criar plásticos comuns', 'Cultivar plantas só na água'],
 ['O que são organismos geneticamente modificados (OGMs)?', 'Seres que tiveram o material genético alterado por técnicas de engenharia genética', 'Seres sem DNA', 'Plantas nativas de uma região', 'Animais domésticos']],
'Espaço': [
 ['Qual foi o primeiro satélite artificial da Terra, lançado em 1957?', 'Sputnik 1', 'Apollo 11', 'Voyager 1', 'Hubble'],
 ['Qual a missão de uma estação espacial como a ISS?', 'Servir de laboratório em órbita para pesquisa e vida humana', 'Entregar cartas', 'Rastrear aviões', 'Produzir energia para a Terra'],
 ['O que estuda a astrobiologia?', 'A origem, a evolução e a possibilidade de vida no universo', 'A composição das estrelas apenas', 'O clima de Marte apenas', 'A geologia da Lua apenas']],
'Futuro e sociedade': [
 ['Qual dessas tecnologias mistura o mundo real com elementos virtuais?', 'Realidade aumentada', 'Rádio AM', 'Fax', 'Telégrafo'],
 ['Por que a ética em IA importa?', 'Sistemas automatizados podem causar vieses e danos se mal projetados', 'Porque a IA é infalível', 'Porque IA não usa dados', 'Porque substitui qualquer lei'],
 ['O que é longevidade como campo de estudo?', 'Pesquisa sobre como viver mais e com mais saúde', 'Estudo do tempo de viagem', 'Estudo de antiguidades', 'Estudo de colheitas']],
'Genética e mutagênese': [
 ['Qual molécula guarda a informação genética na maioria dos seres vivos?', 'DNA', 'Lipídio', 'Glicose', 'ATP'],
 ['O que é uma mutação?', 'Alteração na sequência do material genético', 'Perda de água pela célula', 'Divisão normal da célula', 'Digestão de proteínas'],
 ['Qual agente é conhecido por causar mutações no DNA?', 'Radiação ionizante', 'Luz de lanterna', 'Água potável', 'Som de baixa intensidade']],
'Botânica': [
 ['Qual processo permite às plantas produzir açúcares usando luz?', 'Fotossíntese', 'Respiração celular', 'Fermentação', 'Digestão'],
 ['Qual tecido vegetal conduz a seiva elaborada (açúcares)?', 'Floema', 'Xilema', 'Epiderme', 'Súber'],
 ['O que estuda a fitogeografia?', 'A distribuição geográfica das plantas', 'A cura de doenças em animais', 'A composição de rochas', 'O movimento dos astros']],
'Zoologia': [
 ['Como se chamam os animais sem coluna vertebral?', 'Invertebrados', 'Vertebrados', 'Mamíferos', 'Répteis'],
 ['Qual característica define os mamíferos?', 'Glândulas mamárias que produzem leite', 'Penas no corpo', 'Respiração por brânquias', 'Ovos com casca calcária'],
 ['O que estuda a etologia?', 'O comportamento animal', 'A estrutura dos fósseis', 'A composição do solo', 'A fisiologia vegetal']],
'Citologia e morfologia': [
 ['Qual organela é a principal produtora de energia (ATP) da célula?', 'Mitocôndria', 'Ribossomo', 'Lisossomo', 'Vacúolo'],
 ['O que a histologia estuda?', 'Os tecidos', 'Os astros', 'As rochas', 'Os idiomas'],
 ['O que é a embriologia?', 'O estudo do desenvolvimento do embrião', 'O estudo dos ossos fossilizados', 'O estudo das doenças infecciosas', 'O estudo do clima']],
'Bioquímica e biologia molecular': [
 ['Qual é a função das enzimas?', 'Acelerar reações químicas nos seres vivos', 'Armazenar informação genética', 'Isolar termicamente o corpo', 'Produzir luz'],
 ['Em qual organela ocorre a síntese de proteínas?', 'Ribossomo', 'Núcleo', 'Membrana plasmática', 'Cloroplasto'],
 ['Qual é o fluxo clássico da informação genética?', 'DNA, RNA, proteína', 'Proteína, RNA, DNA', 'RNA, lipídio, DNA', 'Proteína, DNA, glicose']],
'Ciências oceânicas': [
 ['Qual a principal causa das marés?', 'A atração gravitacional da Lua e do Sol', 'Os ventos alísios apenas', 'A rotação do núcleo da Terra', 'O sal da água do mar'],
 ['Qual sal domina a salinidade da água do mar?', 'Cloreto de sódio', 'Carbonato de cálcio', 'Sulfato de cobre', 'Nitrato de potássio'],
 ['O que é a termoclina?', 'Camada em que a temperatura da água muda rapidamente com a profundidade', 'Uma corrente superficial quente', 'Um tipo de onda de tempestade', 'Uma fossa oceânica']],
'Fisiologia e biofísica': [
 ['Qual órgão bombeia o sangue pelo corpo?', 'Coração', 'Fígado', 'Pulmão', 'Rim'],
 ['O que é homeostase?', 'Manutenção do equilíbrio interno do organismo', 'Perda de peso rápida', 'Divisão do núcleo da célula', 'Produção de fósseis'],
 ['Por que a difusão de gases ocorre nos alvéolos pulmonares?', 'Há diferença de concentração entre o ar e o sangue', 'Os alvéolos bombeiam gases com ATP', 'O ar é empurrado pelo fígado', 'O sangue não troca gases']],
'Imunologia': [
 ['Qual a função dos anticorpos?', 'Reconhecer e neutralizar antígenos', 'Transportar oxigênio', 'Digerir gorduras', 'Produzir hormônios da tireoide'],
 ['Como uma vacina protege o organismo?', 'Estimula a memória imunológica sem causar a doença', 'Mata todos os vírus do ambiente', 'Substitui as células sanguíneas', 'Aumenta a temperatura do corpo permanentemente'],
 ['Quais células produzem anticorpos?', 'Linfócitos B (plasmócitos)', 'Hemácias', 'Plaquetas', 'Neurônios']],
'Microbiologia e parasitologia': [
 ['Qual organismo causa a malária?', 'Plasmodium, transmitido por mosquito', 'Um vírus transmitido pelo ar', 'Uma bactéria da água', 'Um fungo do solo'],
 ['Antibióticos agem contra qual tipo de microrganismo?', 'Bactérias', 'Vírus', 'Ácaros', 'Raios UV'],
 ['O que é um hospedeiro definitivo?', 'Onde o parasito atinge a fase adulta ou sexuada', 'O local onde o parasito morre sempre', 'O vetor que apenas transporta ovos', 'Qualquer planta próxima']],
'Farmacologia e toxicologia': [
 ['O que estuda a farmacologia?', 'A ação dos fármacos no organismo', 'A estrutura dos astros', 'A composição das rochas', 'A construção de pontes'],
 ['O que significa dose-resposta?', 'Relação entre a dose de uma substância e o efeito observado', 'Número de comprimidos na caixa', 'Horário de abertura da farmácia', 'Preço do medicamento'],
 ['O que a toxicologia investiga?', 'Efeitos nocivos de substâncias sobre os seres vivos', 'Técnicas de pintura', 'Regras de gramática', 'Rotas de navegação']],
'Ciência da computação': [
 ['O que é um algoritmo?', 'Sequência finita de passos para resolver um problema', 'Um tipo de cabo de rede', 'Um componente de vídeo', 'Uma linguagem natural'],
 ['Qual modelo teórico formalizou a ideia de computação?', 'Máquina de Turing', 'Lei de Ohm', 'Tabela periódica', 'Teorema do binômio'],
 ['Qual a complexidade típica da busca binária em lista ordenada de n elementos?', 'O(log n)', 'O(n²)', 'O(n!)', 'O(2ⁿ)']],
'Engenharia de minas': [
 ['O que é a lavra?', 'A extração do minério da jazida', 'A venda do minério', 'A pintura das rochas', 'O transporte de água'],
 ['O que é beneficiamento (tratamento) de minérios?', 'Processos que concentram o mineral de interesse', 'Escavação de túneis', 'Mapeamento por satélite', 'Perfuração de poços de petróleo'],
 ['O que se faz na pesquisa mineral?', 'Localizar e avaliar depósitos minerais', 'Fabricar máquinas', 'Refinar petróleo', 'Medir a umidade do ar']],
'Metalurgia e materiais': [
 ['O aço é principalmente uma liga de ferro com qual elemento?', 'Carbono', 'Cobre', 'Chumbo', 'Mercúrio'],
 ['O que é metalurgia extrativa?', 'Obtenção do metal a partir do minério', 'Pintura de metais', 'Corte de vidros', 'Reciclagem de papel'],
 ['Qual destes é um material não metálico?', 'Cerâmica', 'Aço', 'Alumínio', 'Bronze']],
'Engenharia química': [
 ['O que é uma operação unitária?', 'Etapa básica de processo, como destilação ou filtração', 'Uma máquina de costura', 'Um tipo de contrato', 'Um software de planilhas'],
 ['Qual processo separa líquidos por diferença de ponto de ebulição?', 'Destilação', 'Filtração', 'Decantação', 'Peneiração'],
 ['Qual a função de um catalisador?', 'Acelerar uma reação sem ser consumido', 'Esfriar o reator', 'Medir pressão', 'Armazenar produto final']],
'Engenharia sanitária': [
 ['Qual etapa da estação de tratamento de água remove partículas por sedimentação?', 'Decantação', 'Fluoretação', 'Cloração', 'Captação'],
 ['Para que serve a cloração da água?', 'Desinfetá-la', 'Adoçá-la', 'Colori-la', 'Aquecê-la'],
 ['O que é saneamento básico?', 'Água potável, esgoto, resíduos e drenagem', 'Apenas coleta de lixo', 'Apenas energia elétrica', 'Apenas telefonia']],
'Engenharia de produção': [
 ['O que busca a pesquisa operacional?', 'Apoiar decisões ótimas com modelos matemáticos', 'Pintar fábricas', 'Escrever manuais de uso', 'Medir ruídos'],
 ['O princípio just in time visa...', 'Produzir apenas o necessário, na hora certa', 'Estocar o máximo possível', 'Aumentar o desperdício', 'Reduzir a qualidade'],
 ['O que é um gargalo de produção?', 'A etapa que limita a capacidade do processo', 'O local de entrega', 'Um tipo de embalagem', 'A etapa mais rápida']],
'Engenharia nuclear': [
 ['Qual processo ocorre em reatores nucleares comerciais?', 'Fissão nuclear', 'Fusão nuclear', 'Combustão do carvão', 'Eletrólise'],
 ['Qual a função das barras de controle em um reator?', 'Absorver nêutrons para regular a reação', 'Aquecer a água diretamente', 'Gerar eletricidade', 'Armazenar combustível'],
 ['Qual processo alimenta as estrelas, como o Sol?', 'Fusão nuclear', 'Fissão nuclear', 'Combustão química', 'Decaimento beta apenas']],
'Engenharia de transportes': [
 ['O que o planejamento de transportes estuda?', 'Demanda, rotas e infraestrutura para mover pessoas e cargas', 'Receitas culinárias', 'Moda e vestuário', 'Música clássica'],
 ['Qual modal costuma ser mais eficiente para grandes cargas a longas distâncias?', 'Ferroviário ou aquaviário', 'Bicicleta', 'Helicóptero', 'Motocicleta'],
 ['O que é um semáforo coordenado?', 'Sinais sincronizados para melhorar o fluxo de tráfego', 'Um radar de velocidade', 'Um sinal sonoro de ônibus', 'Uma placa de trânsito']],
'Engenharia naval e oceânica': [
 ['O que explica a flutuação de um navio?', 'Empuxo igual ao peso do volume de água deslocado', 'Ausência de gravidade', 'O vento nas velas apenas', 'A cor do casco'],
 ['Para que serve o casco com formato hidrodinâmico?', 'Reduzir a resistência ao avanço na água', 'Aumentar o atrito', 'Reduzir o empuxo', 'Evitar o uso de motor'],
 ['O que é uma plataforma offshore?', 'Estrutura no mar para exploração de petróleo e gás', 'Um tipo de porto seco', 'Uma ponte rodoviária', 'Um farol terrestre']],
'Engenharia aeroespacial': [
 ['Quais forças atuam em um avião em voo?', 'Sustentação, peso, tração e arrasto', 'Apenas peso e tração', 'Apenas arrasto', 'Magnetismo e atrito estático'],
 ['Como funciona o princípio de propulsão de um foguete?', 'Ação e reação ao expelir gases em alta velocidade', 'Hélices empurram o ar', 'Velas captam vento solar sempre', 'Atração da Lua'],
 ['O que é velocidade orbital?', 'Velocidade necessária para permanecer em órbita em torno de um corpo', 'Velocidade de decolagem do avião', 'Velocidade do som', 'Velocidade da luz']],
'Engenharia biomédica': [
 ['Qual equipamento usa campo magnético intenso para gerar imagens do corpo?', 'Ressonância magnética', 'Termômetro', 'Estetoscópio', 'Oxímetro de pulso apenas'],
 ['O que é uma prótese?', 'Dispositivo que substitui parte do corpo ou sua função', 'Um tipo de vacina', 'Um medicamento oral', 'Uma dieta'],
 ['O que é um marca-passo?', 'Dispositivo que regula o ritmo do coração', 'Um aparelho que mede pressão', 'Uma máscara de oxigênio', 'Um tipo de seringa']],
'Odontologia': [
 ['Qual especialidade corrige o alinhamento dos dentes e da mordida?', 'Ortodontia', 'Endodontia', 'Periodontia', 'Odontopediatria'],
 ['O tratamento de canal é feito por qual especialidade?', 'Endodontia', 'Ortodontia', 'Periodontia', 'Radiologia odontológica'],
 ['Qual é o tecido mais mineralizado do corpo humano, presente na coroa dos dentes?', 'Esmalte', 'Dentina', 'Cemento', 'Polpa']],
'Fonoaudiologia e reabilitação': [
 ['Qual profissional trabalha com distúrbios da fala, da voz e da audição?', 'Fonoaudiólogo', 'Podólogo', 'Optometrista', 'Nutricionista'],
 ['Qual profissional ajuda a pessoa a recuperar autonomia em atividades diárias, como vestir-se e cozinhar?', 'Terapeuta ocupacional', 'Fonoaudiólogo', 'Radiologista', 'Nutricionista'],
 ['O que a fisioterapia usa para recuperar a função motora?', 'Exercícios e recursos físicos, como calor, eletricidade e movimento', 'Antibióticos injetáveis', 'Cirurgias a laser', 'Dietas hipocalóricas']],
'Medicina veterinária': [
 ['Qual vacina previne a raiva em cães e gatos?', 'Antirrábica', 'Tríplice viral', 'BCG', 'Hepatite B'],
 ['A inspeção de produtos de origem animal fiscaliza o quê?', 'A sanidade e a qualidade de carne, leite, ovos e pescado', 'A velocidade de veículos de transporte', 'A temperatura dos oceanos', 'A genética de plantas'],
 ['O que é uma zoonose?', 'Doença transmissível entre animais e seres humanos', 'Doença que afeta apenas plantas', 'Distúrbio genético exclusivo de aves', 'Deficiência vitamínica de ruminantes']],
'Zootecnia': [
 ['O que a zootecnia estuda?', 'A criação e a produção de animais domésticos', 'O comportamento das estrelas', 'A formação das rochas', 'O cultivo de fungos em laboratório'],
 ['Quais animais são ruminantes?', 'Bovinos, ovinos e caprinos', 'Galinhas, patos e perus', 'Cavalos, jumentos e zebras', 'Porcos, javalis e cutias'],
 ['A que se dedica a forragicultura?', 'Às plantas usadas na alimentação animal, como pastagens', 'Às raças de cães de guarda', 'Às técnicas de abate', 'Ao tratamento de água potável']],
'Agronomia': [
 ['O que a ciência do solo estuda?', 'Formação, composição e fertilidade dos solos', 'Órbitas de satélites', 'Correntes oceânicas', 'Estruturas de pontes'],
 ['O que é fitossanidade?', 'O cuidado com a saúde das plantas, controlando pragas e doenças', 'O estudo de fósseis vegetais', 'A classificação de nuvens', 'A poda de plantas ornamentais'],
 ['O que é rotação de culturas?', 'Alternar espécies cultivadas na mesma área ao longo das safras', 'Plantar a mesma espécie todos os anos', 'Irrigar apenas à noite', 'Queimar a palha após a colheita']],
'Ciências florestais': [
 ['O que é silvicultura?', 'O cultivo e o manejo de florestas', 'A criação de peixes', 'O estudo de cavernas', 'A fabricação de vidro'],
 ['O que caracteriza o manejo florestal sustentável?', 'Explorar a floresta de modo a permitir sua regeneração', 'Cortar toda a área de uma só vez', 'Substituir a floresta por pasto', 'Queimar a área para limpá-la'],
 ['Qual é uma fonte de energia de biomassa florestal?', 'Lenha e resíduos de madeira', 'Urânio enriquecido', 'Vento de altitude', 'Calor do manto terrestre']],
'Pesca e aquicultura': [
 ['O que é aquicultura?', 'A criação de organismos aquáticos, como peixes e camarões', 'A caça de aves migratórias', 'A mineração em leitos de rio', 'O estudo de geleiras'],
 ['O que é o período de defeso na pesca?', 'Época em que a pesca é proibida para proteger a reprodução das espécies', 'Temporada de maior captura', 'Taxa cobrada sobre barcos', 'Tipo de rede de arrasto'],
 ['Rios, lagos e represas fazem parte de qual categoria de recursos pesqueiros?', 'Águas interiores', 'Marinhos', 'Oceânicos', 'Polares']],
'Engenharia agrícola': [
 ['Quais máquinas fazem parte da mecanização agrícola?', 'Tratores e colheitadeiras', 'Teares e prensas têxteis', 'Guindastes portuários', 'Aceleradores de partículas'],
 ['Como funciona a irrigação por gotejamento?', 'Aplica a água em pequenas gotas, direto na região das raízes', 'Lança jatos de alta pressão sobre toda a área', 'Inunda o campo por completo', 'Espalha neblina sobre as folhas'],
 ['O que é energização rural?', 'Levar energia elétrica e outras fontes ao campo', 'Aumentar a vitamina das rações', 'Medir a radiação solar na lavoura', 'Reduzir a velocidade dos tratores']],
'Ciência e tecnologia de alimentos': [
 ['Qual técnica usa calor para reduzir microrganismos no leite?', 'Pasteurização', 'Destilação', 'Decantação', 'Torrefação'],
 ['Para que serve uma embalagem a vácuo?', 'Retirar o ar para retardar a deterioração do alimento', 'Aumentar o oxigênio no interior', 'Acelerar a fermentação', 'Dissolver o sal'],
 ['O que a análise sensorial avalia em um alimento?', 'Aparência, aroma, sabor e textura percebidos pelos sentidos', 'Somente o valor calórico por calorimetria', 'A rede elétrica da fábrica', 'O preço no mercado']],
'Engenharias especializadas': [
 ['O que a engenharia cartográfica produz?', 'Mapas e cartas a partir de medições do terreno', 'Circuitos integrados', 'Tecidos técnicos', 'Combustíveis'],
 ['Quais áreas a mecatrônica combina?', 'Mecânica, eletrônica e computação', 'Química, botânica e geologia', 'Direito, economia e história', 'Música, dança e teatro'],
 ['Qual engenheiro faz a medição e a demarcação de terrenos?', 'Engenheiro de agrimensura', 'Engenheiro têxtil', 'Atuário', 'Bibliotecário']],
'Ciência jurídica': [
 ['Qual ramo do direito regula as relações entre o Estado e os cidadãos?', 'Direito público', 'Direito privado', 'Direito de família', 'Direito de vizinhança'],
 ['O Código Civil pertence a qual ramo do direito?', 'Direito privado', 'Direito penal', 'Direito tributário', 'Direito eleitoral'],
 ['Qual destes é um ramo do direito público?', 'Direito constitucional', 'Direito civil', 'Direito comercial', 'Direito de família']],
'Administração': [
 ['Qual função administrativa define metas e os meios para alcançá-las?', 'Planejamento', 'Auditoria', 'Depreciação', 'Franquia'],
 ['O que a administração pública gerencia?', 'Recursos e serviços do Estado em benefício da população', 'Apenas lucros de empresas privadas', 'Somente contratos entre empresas', 'Fundos de investimento'],
 ['O que é um organograma?', 'Diagrama que representa a estrutura hierárquica de uma organização', 'Planilha de impostos', 'Contrato de trabalho', 'Balanço patrimonial']],
'Planejamento urbano e regional': [
 ['O que é um plano diretor?', 'Instrumento que orienta o desenvolvimento e a ocupação de um município', 'Mapa de rotas de ônibus', 'Lista de impostos municipais', 'Cadastro de moradores'],
 ['Para que serve o zoneamento urbano?', 'Definir os usos permitidos em cada parte da cidade', 'Medir a altitude das montanhas', 'Contar os habitantes', 'Calcular a tarifa de energia'],
 ['Qual serviço urbano costuma ser responsabilidade do município?', 'Coleta de lixo e limpeza urbana', 'Emissão de passaportes', 'Controle do espaço aéreo', 'Cunhagem de moedas']],
'Demografia': [
 ['O que a demografia estuda?', 'Populações: tamanho, distribuição e dinâmica', 'A estrutura dos átomos', 'O movimento das placas tectônicas', 'A formação das palavras'],
 ['Quais componentes explicam a variação de uma população?', 'Natalidade, mortalidade e migração', 'Renda, consumo e poupança', 'Clima, relevo e vegetação', 'Idade, peso e altura'],
 ['O que uma pirâmide etária mostra?', 'A distribuição da população por idade e sexo', 'O PIB por região', 'A altitude dos municípios', 'Os partidos mais votados']],
'Sociologia e ciências sociais': [
 ['Qual sociólogo francês escreveu "O Suicídio"?', 'Émile Durkheim', 'Charles Darwin', 'Sigmund Freud', 'Isaac Newton'],
 ['O que a sociologia urbana estuda?', 'As relações sociais e os problemas das cidades', 'Apenas a arquitetura dos prédios', 'A fauna das florestas', 'O funcionamento dos vulcões'],
 ['Qual abordagem de Max Weber busca compreender o sentido que as pessoas dão às suas ações?', 'Sociologia compreensiva', 'Materialismo dialético', 'Positivismo de Comte', 'Fato social de Durkheim']],
'Antropologia e arqueologia': [
 ['O que a arqueologia estuda?', 'Sociedades do passado a partir de vestígios materiais', 'Estrelas distantes', 'Doenças infecciosas', 'Mercados financeiros'],
 ['Qual método a antropologia usa para conhecer uma cultura convivendo com ela?', 'Pesquisa etnográfica, com observação participante', 'Sismografia', 'Cromatografia', 'Auditoria contábil'],
 ['Qual antropólogo escreveu "Tristes Trópicos"?', 'Claude Lévi-Strauss', 'Bronisław Malinowski', 'Franz Boas', 'Gilberto Freyre']],
'Geografia': [
 ['O que estuda a geografia humana?', 'A relação entre as sociedades e o espaço que ocupam', 'As camadas internas da Terra', 'A composição química do ar', 'A órbita dos planetas'],
 ['O que é a escala de um mapa?', 'A relação entre a distância no mapa e a distância real', 'A altura do relevo', 'O tamanho da legenda', 'O número de cores usadas'],
 ['O que é uma região na geografia regional?', 'Um recorte do espaço com características comuns que o distinguem de outros', 'Sempre um estado político', 'Qualquer área com mais de 1 milhão de habitantes', 'Apenas um bioma']],
'Economia doméstica e turismo': [
 ['O que o turismo envolve?', 'Deslocamentos e atividades de pessoas fora de seu local habitual, por lazer ou negócios', 'Somente o transporte de cargas', 'Apenas hotelaria de luxo', 'A extração de minérios'],
 ['O que é hospitalidade no turismo?', 'O acolhimento ao visitante em hospedagem, alimentação e serviços', 'A doação de remédios', 'A cobrança de taxas aduaneiras', 'A medição de ruído urbano'],
 ['Qual é o foco da economia doméstica?', 'Gestão de recursos, consumo e bem-estar da família', 'Comércio entre países', 'Política monetária', 'Planejamento de rodovias']],
'Teologia': [
 ['O que estuda a teologia?', 'Questões sobre Deus e o sagrado a partir de uma tradição religiosa', 'Fósseis de dinossauros', 'Contratos comerciais', 'Estruturas de pontes'],
 ['O que a teologia moral aborda?', 'Princípios de conduta e ética à luz de uma fé', 'A formação de montanhas', 'O cálculo de juros', 'As técnicas de canto'],
 ['Qual ramo da teologia organiza de forma sistemática as doutrinas de uma religião?', 'Teologia sistemática', 'Teologia pastoral', 'Teologia moral', 'História da teologia']],
'Ciência da informação': [
 ['Qual profissional organiza e gerencia acervos de livros e outros documentos?', 'Bibliotecário', 'Cartógrafo', 'Atuário', 'Perito'],
 ['O que a arquivologia estuda?', 'A organização e a preservação de documentos produzidos por instituições', 'As raças de animais', 'A formação de estrelas', 'As técnicas de pintura'],
 ['O que é a Classificação Decimal de Dewey?', 'Um sistema de organização de livros por assunto em bibliotecas', 'Uma escala de dureza de minerais', 'Um sistema de numeração de rodovias', 'Uma tabela de elementos químicos']],
'Jornalismo e mídia': [
 ['Qual é o objetivo central do jornalismo?', 'Informar o público com fatos apurados', 'Vender produtos por anúncios', 'Entreter apenas com ficção', 'Registrar contratos'],
 ['O que é o lide em um texto jornalístico?', 'O parágrafo inicial, que resume o essencial da notícia', 'O título da seção', 'A legenda da foto', 'A assinatura do editor'],
 ['O que diferencia relações públicas de propaganda?', 'Relações públicas cuidam do relacionamento e da imagem de uma organização; propaganda divulga produtos ou ideias', 'São a mesma atividade com nomes diferentes', 'Propaganda é feita apenas por governos', 'Relações públicas só atuam em rádio']],
'Ciência da linguagem': [
 ['Qual ciência estuda a linguagem de forma científica?', 'Linguística', 'Paleografia', 'Cartografia', 'Geomorfologia'],
 ['O que estuda a sociolinguística?', 'A relação entre língua e sociedade, incluindo variações regionais e sociais', 'Apenas a escrita antiga', 'A anatomia das cordas vocais', 'As regras de contagem de sílabas'],
 ['Qual linguista suíço é considerado o pai da linguística moderna?', 'Ferdinand de Saussure', 'Noam Chomsky', 'Roman Jakobson', 'Leonard Bloomfield']],
'Letras': [
 ['Qual língua clássica deu origem ao português?', 'Latim', 'Grego moderno', 'Árabe moderno', 'Tupi'],
 ['O que estuda a teoria da literatura em Letras?', 'Conceitos e métodos para analisar textos literários', 'Receitas culinárias', 'Fórmulas químicas', 'Mapas rodoviários'],
 ['O que é literatura comparada?', 'O estudo das relações entre obras, autores ou literaturas de culturas diferentes', 'A comparação de preços de livros', 'A leitura em voz alta', 'A classificação de bibliotecas']],
'Artes cênicas e cinema': [
 ['Quem escreve o texto de uma peça de teatro?', 'Dramaturgo', 'Cenógrafo', 'Coreógrafo', 'Maestro'],
 ['Qual profissional cria o espaço e os elementos visuais de uma encenação?', 'Cenógrafo', 'Roteirista', 'Regente', 'Dramaturgo'],
 ['Quem conduz atores e equipe durante a filmagem de um filme?', 'Diretor', 'Montador', 'Técnico de som', 'Figurinista']]

};
if (typeof module !== 'undefined' && module.exports) module.exports = QUIZ;
else root.NEXUS_QUIZ = QUIZ;
})(typeof window !== 'undefined' ? window : globalThis);
