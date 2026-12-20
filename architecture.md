# Arquitetura — Nexus

## Produto
Atlas pessoal de conhecimentos com progressão de RPG, baseado no protótipo Nexus fornecido. O frontend continua estático e responsivo, sem conta; uma API Node e o banco gerenciado guardam apenas snapshots de compartilhamento explicitamente solicitados.

## Estrutura
- `index.html`: estrutura semântica da aplicação e metadados.
- `styles.css`: estilos do protótipo e novos estilos de compartilhamento.
- `app.js`: catálogo e interações do protótipo, persistência local e recursos de compartilhamento.
- `assets/`: logotipos e favicon enviados pelo usuário.
- `manus-routes.json`: manifesto da rota inicial servido em `/manus-routes.json`.

## Direção visual
Preservar a identidade do protótipo: HUD futurista de RPG, fundo azul-noite com grade discreta, painéis escuros, acentos ciano/menta/magenta/âmbar, avatar chibi em SVG e tipografia Chakra Petch + IBM Plex Sans/Mono. A navegação superior mantém Perfil, Biblioteca e Mapa; a interface reorganiza as ações de compartilhamento no cartão do perfil e mantém responsividade, foco visível e movimento reduzido.

## Dados e compartilhamento
O perfil proprietário continua salvo no `localStorage` do navegador; notas privadas nunca são enviadas. Ao gerar um link curto, o cliente envia ao backend somente nome, avatar, tópicos personalizados e status/níveis mapeados. A API cria um código aleatório de 96 bits para `/s/{codigo}` e armazena o snapshot por 90 dias. Quem possuir o link pode visualizar o snapshot em modo somente leitura; não existe listagem pública. Snapshots expirados deixam de ser lidos e são removidos nas rotinas de limpeza. Links antigos `#share=...` continuam sendo decodificados localmente. Também é possível baixar o snapshot como JSON.

## Execução e publicação
O Preview usa `server.js` na porta 3000, que serve os arquivos estáticos e a API. A publicação mantém o frontend em `dist` estático e encaminha `/api/*` ao container Node; o fallback estático abre `/s/{codigo}` diretamente. O container aplica a migração idempotente e usa o MySQL gerenciado. Uma rotina diária autorizada remove snapshots vencidos; a API também limpa registros vencidos em acessos/criações. Publicação automática permanece desligada.

## Atualização: link sem servidor e importação de perfil
- `createShortShareLink` tenta `POST /api/shares` (timeout de 6 s). Se não houver servidor (GitHub Pages, hospedagem estática, preview) ou ele falhar, gera um link compacto `#share=Z…`: o snapshot é empacotado em texto, comprimido com `CompressionStream('deflate-raw')` e codificado em base64url. Esse link não expira e não precisa de backend. Navegadores sem `CompressionStream` usam o formato longo antigo.
- Links `#share=` antigos (base64 de JSON) continuam abrindo. Links `Z…` inválidos mostram aviso em vez de abrir o perfil local.
- Importar perfil (`#importDlg`): aceita arquivo JSON do botão "Baixar perfil JSON", conteúdo JSON colado, link `#share=…` ou link/código curto do mesmo site. Opções: substituir o perfil ou mesclar (o seu vence em conflito). Anotações nunca são alteradas. Em um link compartilhado, o botão "Salvar como meu perfil" usa o mesmo fluxo.
- `startNexus` constrói o catálogo base antes de ler links, para reconhecer tópicos personalizados.

## Atualização: descoberta local e quiz por nível
- A descoberta sugere a área por correspondência local com o catálogo e palavras-chave; o usuário pode trocar o destino antes de adicionar. Nenhum tema digitado é enviado a uma API ou serviço de IA.
- É possível criar uma área personalizada dentro de um domínio e adicionar tópicos próprios com explicações simples. Áreas, tópicos e explicações permanecem no navegador e são incluídos nos snapshots somente quando o tópico correspondente está mapeado.
- Fichas de tópicos mostram explicações curadas quando disponíveis e, nos demais casos, um resumo contextual da área e do domínio; tópicos e áreas personalizados podem ter explicações próprias.
- Os quizzes combinam o banco curado com perguntas locais sobre os tópicos do atlas, organizadas em cinco faixas. O nível pessoal seleciona perguntas próximas, e o usuário pode ajustar a faixa manualmente.
- A codificação compacta de snapshots preserva áreas personalizadas e explicações sem invalidar links existentes.

## Atualização: links com o nome (`/#share=Douglas-B`)
- `POST /api/aliases` cria ou atualiza o link a partir do nome do perfil ("Douglas B." vira `Douglas-B`); `GET /api/aliases/:alias` devolve o snapshot. A tabela `profile_aliases` vem de `migrations/002_profile_aliases.sql`, e `lib/migrate.cjs` agora aplica todas as migrações em ordem.
- Cada navegador gera um segredo de dono (`nexus-share-id` no localStorage); o servidor guarda só o hash. Quem tem o segredo atualiza o mesmo link; outra pessoa com o mesmo nome recebe `Douglas-B-xxxx`. Ninguém sobrescreve o perfil de outro.
- Validade de 90 dias, renovada a cada leitura ou atualização. A criação tem limite de 40 pedidos por hora por IP.
- Sem servidor (ou se a API falhar), o botão cai para o link compactado `#share=Z.…`. Os links aleatórios `/s/código` antigos continuam funcionando.
- Atenção: o nome vira o endereço, então qualquer pessoa que adivinhe `#share=Douglas-B` vê o perfil (nome, avatar, status). Anotações privadas nunca são enviadas.
