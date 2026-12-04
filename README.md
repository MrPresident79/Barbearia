# Lottus Barbearia Clube

Website institucional + agendamento online + painel operacional, com React/TypeScript/Vite, Cloudflare Pages, Workers e D1. A infraestrutura não é provisionada automaticamente.

## Rodar localmente

Requer Node 22+ e npm.

```sh
npm install
cd worker
npm install
npx wrangler d1 migrations apply lottus-db --local
npm run dev
# outro terminal, raiz:
npm run dev
```

Para a configuração local, substitua REPLACE_WITH_D1_ID pelo UUID do D1 que você criou; use um arquivo worker/.dev.vars (não versionado) contendo BOOTSTRAP_SECRET e BOOKING_SECRET com valores aleatórios longos e diferentes. O proxy Vite encaminha /api ao Worker local. Use HTTPS no ambiente publicado; cookies Secure podem exigir HTTPS local dependendo do navegador.

## Publicar (Cloudflare)

1. Na pasta worker, execute npx wrangler login e npx wrangler d1 create lottus-db. Copie o UUID retornado para worker/wrangler.toml.
2. Execute npx wrangler d1 migrations apply lottus-db --remote.
3. Gere dois segredos aleatórios distintos (por exemplo openssl rand -hex 32). Execute npx wrangler secret put BOOKING_SECRET e npx wrangler secret put BOOTSTRAP_SECRET. Não coloque valores no Git.
4. Opcional: npx wrangler r2 bucket create lottus-media. Descomente o binding MEDIA em worker/wrangler.toml.
5. Execute npx wrangler deploy na pasta worker.
6. Crie a primeira conta com uma chamada POST /api/bootstrap no endereço HTTPS do Worker, cabeçalhos Content-Type: application/json e Authorization: Bearer <BOOTSTRAP_SECRET>, corpo {"email":"SEU_EMAIL","password":"SENHA_FORTE_DE_PELO_MENOS_12_CARACTERES"}. Faça isso localmente em seu terminal, sem gravar a senha no Git. Após a criação, remova BOOTSTRAP_SECRET com npx wrangler secret delete BOOTSTRAP_SECRET. Preserve BOOKING_SECRET; a rotação invalida a reprodução idempotente de tokens antigos.
7. Na raiz, npm install e npm run build. Crie projeto Pages lottus-site e configure o binding de serviço API -> lottus-api (produção e preview, conforme seus ambientes). O arquivo wrangler.toml raiz e functions/api/[[path]].js definem o proxy de mesma origem. Publique com npx wrangler pages deploy dist --project-name lottus-site, ou conecte o GitHub no painel Pages (build npm run build, diretório dist, branch escolhida).
8. Em Pages, associe o domínio personalizado via painel; não exponha chaves no frontend. Acesse /admin/login e configure catálogo, equipe, horário geral e horário de cada profissional. Sem essas informações, a agenda permanece vazia intencionalmente.

## Demonstração isolada

Crie outro D1, outro Worker, outro Pages e, se necessário, outro R2. Use nomes/bindings próprios. Aplique as migrações ao D1 demonstrativo, depois worker/demo.sql via wrangler d1 execute NOME_DEMO --remote --file=demo.sql (na pasta worker). Defina DEMO="true" no Worker demonstrativo. Crie conta administrativa própria pelo bootstrap. Nunca execute o seed no banco real. Serviços e profissionais de exemplo são explicitamente fictícios. Não há dados inventados em produção.

## Backup e manutenção

Use wrangler d1 export NOME_DB --remote --output=backup.sql, guarde o backup criptografado em local privado e teste a restauração em outro D1 antes de qualquer substituição. Faça backup separado das imagens R2. Não envie SQL de produção para GitHub. Revise os horários existentes antes de alterar o expediente. Revise os segredos e acessos periodicamente. Para outra barbearia, use instalação e banco isolados.

## Testes

npm test executa testes unitários da lógica de horários, sobreposição e valores. npm run build verifica TypeScript e gera dist. CI executa ambos. A implantação real, concorrência do D1, permissões, testes em dois dispositivos e validação visual devem ser testados após configurar a infraestrutura.

## Escopo e limites atuais

A versão implementa catálogo, seleção múltipla, profissional, disponibilidade, agendamento, token de gerenciamento, cancelamento/reagendamento, login administrativo, agenda, CRUD básico, pagamentos manuais, despesas, comissões, uploads R2 e auditoria. Não inclui automação de WhatsApp, Pix real, recuperação de senha, importação de avaliações, fusão/exclusão LGPD de clientes, mapa incorporado, calendário visual com blocos proporcionais, integração de notificações, relatórios financeiros completos, acessibilidade e testes de ponta a ponta completos. A política de privacidade provisória deve ser validada pelo proprietário. Não há fotografia confirmada da Lottus no material entregue; use a área Conteúdo para enviar a foto e marca oficiais. Não se trata de uma versão certificada para produção.
