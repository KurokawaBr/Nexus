# Requisitos — Nexus

## Requisitos do produto
1. Preservar o protótipo enviado: atlas com domínios, áreas e tópicos; status “Já conheço”, “Estou desenvolvendo” e “Quero aprender”; XP, níveis, maestria, missões, pontes, conquistas, avatar personalizável e mapas.
2. Manter o perfil pessoal e as alterações persistidos localmente no navegador, sem solicitar login.
3. Permitir compartilhar os status do perfil com um resumo que inclua nível, XP e quantidades por estado. Usar a interface nativa de compartilhamento quando disponível; oferecer cópia de texto como alternativa.
4. Permitir salvar um snapshot do perfil para compartilhar por link curto `/s/{codigo}`. O snapshot deve levar nome, avatar, conhecimentos mapeados e estados/níveis, abrir no próprio Nexus e ser somente leitura; links curtos expiram após 90 dias e os links longos antigos continuam funcionando.
5. Permitir baixar o snapshot do perfil como arquivo JSON para guardar ou compartilhar.
6. Manter o perfil original no navegador e não enviar notas privadas. Somente ao gerar explicitamente um link curto, enviar a lista permitida do snapshot ao servidor; qualquer pessoa com o link pode visualizar o perfil e o snapshot expira após 90 dias.
7. Em um link de snapshot, permitir navegar/compartilhar, bloquear alterações no perfil importado e oferecer retorno ao perfil local.
8. Manter o visual e o conteúdo existentes do protótipo, com acessibilidade básica, foco visível e adaptação móvel.

## Limites conhecidos
- Links curtos dependem do backend e do banco gerenciado do Nexus; não exigem conta, e o código aleatório funciona como chave de acesso.
- Links antigos com `#share=...` mantêm o snapshot dentro da URL e continuam sendo decodificados no navegador.
- Os snapshots curtos não têm página de listagem pública; qualquer pessoa que receba o link pode abrir o perfil em modo somente leitura até a expiração.
- O navegador pode limitar o compartilhamento nativo e o clipboard; nesses casos, o texto/link permanece visível para cópia manual.
