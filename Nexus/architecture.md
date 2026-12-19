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
