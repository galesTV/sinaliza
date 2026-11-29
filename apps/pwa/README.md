# Sinaliza — PWA (plataforma de aprendizagem)

Aplicação educacional instalável do Sinaliza, publicada em [https://sinaliza-pwa.vercel.app/](https://sinaliza-pwa.vercel.app/).

O PWA implementa a estrutura da plataforma de aprendizagem de Libras: autenticação, modo visitante, trilhas, demonstração guiada, laboratórios, Biblioteca Cultural, persistência de progresso e fallback offline. O Sinaliza é uma plataforma de aprendizagem — não um tradutor nem um sistema de reconhecimento linguístico de Libras.

## Estado atual da release

- Trilhas de **alfabeto manual** e **vocabulário básico** implementadas como estrutura navegável de módulos e lições.
- Conteúdos pedagógicos oficiais ainda **em preparação e validação**; não há lições oficiais publicadas nesta release.
- Demonstração guiada disponível para apresentar o formato de aprendizagem, **sem gerar progresso pedagógico oficial**.
- Laboratórios disponíveis como demonstrações técnicas e ferramentas de revisão, separados da experiência pedagógica oficial.
- Biblioteca Cultural publicada com dois registros documentais: **Literatura em Libras** e **Contação de Histórias**. Publicação documental não implica validação por especialistas.
- Autenticação e persistência implementadas com Supabase; modo visitante permanece disponível sem credenciais.
- Visão computacional experimental executada localmente no navegador, sem reconhecimento ou avaliação linguística validada.
- Service worker e fallback offline implementados. O suporte offline atual é uma contingência para falta de conexão, não uma experiência completa de aprendizagem offline.

## Tecnologias

- [Next.js](https://nextjs.org/) 16.4.5 (App Router, Turbopack, Cache Components)
- [React](https://react.dev/) 19.3.0
- [TypeScript](https://www.typescriptlang.org/) em modo `strict`
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Supabase](https://supabase.com/) Auth, PostgreSQL e Row Level Security
- [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) no navegador
- [Vitest](https://vitest.dev/) para testes unitários
- [Playwright](https://playwright.dev/) para testes end-to-end

## Pré-requisitos

- Node.js `>=22.12.0` — `20.9` é o mínimo do Next.js 16, mas a suíte de testes com Vitest 5 exige `^22.12.0 || ^24.0.0 || >=26.0.0`; a release foi verificada com `v24.22.2`.
- npm.

## Executando localmente

A partir deste diretório (`apps/pwa`):

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. Quando a landing estiver usando a porta `3000`, use outra porta:

```bash
npm run dev -- -p 3001
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa a análise estática do código. |
| `npm run test` | Executa os testes unitários com Vitest. |
| `npm run test:e2e` | Executa a suíte end-to-end padrão do Playwright. |
| `npm run build` | Gera a versão otimizada para produção. |
| `npm run start` | Inicia o servidor de produção após o build. |

Em uma instalação limpa, os tipos de rotas do Next.js podem ser gerados antes de uma verificação TypeScript independente:

```bash
npx next typegen
npx tsc --noEmit
```

Para a suíte end-to-end padrão, instale o navegador do Playwright na primeira execução, se necessário:

```bash
npx playwright install chromium
npm run test:e2e
```

`npm run test:e2e` inicia automaticamente o servidor de desenvolvimento na porta `3100`, conforme `playwright.config.ts`.

## Estrutura atual

```text
pwa/
├── public/
│   ├── brand/              # Assets oficiais da marca
│   ├── icons/              # Ícones do manifest/PWA
│   ├── media/              # Mídias das demonstrações e revisões
│   ├── mediapipe/          # Runtime e modelo MediaPipe auto-hospedados
│   ├── manifest.webmanifest
│   ├── offline.html        # Fallback offline autocontido
│   └── sw.js               # Service worker
├── src/
│   ├── app/
│   │   ├── (auth)/         # Cadastro, login e recuperação de senha
│   │   ├── conta/          # Conta do usuário autenticado
│   │   ├── explorar/       # Área pública cultural controlada por governança
│   │   ├── laboratorio/    # Demonstrações, revisões e experimentos
│   │   ├── trilhas/        # Trilhas, módulos e lições
│   │   └── page.tsx         # Home/dashboard
│   ├── components/         # Interface e componentes de domínio
│   ├── data/               # Catálogos editoriais e dados tipados locais
│   ├── lib/                # Regras de negócio, progresso, auth e visão computacional
│   └── proxy.ts            # Proxy do Next.js para sessão e guarda editorial
├── e2e/                    # Testes end-to-end de desenvolvimento
├── e2e-prod/               # Regressão manual de artifact prebuilt
├── scripts/                # Utilitários manuais de verificação
├── .env.example
├── package.json
└── package-lock.json
```

## Variáveis de ambiente e modo visitante

Copie `.env.example` para `.env.local` para configurar um projeto Supabase próprio:

```bash
cp .env.example .env.local
```

Variáveis públicas documentadas:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxx
SINALIZA_EXPLORE_LAUNCHED=false
```

Apenas a chave *publishable* (`sb_publishable_...`) pode aparecer em variáveis `NEXT_PUBLIC_*`. Chaves *secret* (`sb_secret_...`, service role ou equivalentes) nunca devem ser expostas ao navegador nem commitadas.

Sem variáveis válidas do Supabase, o aplicativo permanece em **modo visitante**: não executa chamadas ao Supabase e o progresso local fica restrito ao armazenamento do navegador. Esse modo permite navegar pela estrutura pública, demonstrações e laboratórios disponíveis.

### Feature flag `SINALIZA_EXPLORE_LAUNCHED`

`SINALIZA_EXPLORE_LAUNCHED=true` é a liberação operacional da entrada **Explorar** na navegação pública. Mesmo com o valor `true`, a entrada só aparece quando existe pelo menos um registro cultural publicável. A flag não publica rascunhos nem contorna a governança editorial.

Para reproduzir localmente a navegação pública da release, configure:

```bash
SINALIZA_EXPLORE_LAUNCHED=true
```

Reinicie o servidor após alterar `.env.local`.

## Autenticação e persistência

Rotas de autenticação:

- `/cadastro` — registro.
- `/login` — entrada.
- `/recuperar` e `/nova-senha` — redefinição de senha.
- `/auth/confirm` — callback de confirmação.
- `/auth/recovery` — callback exclusivo de recuperação.
- `/conta` — área da conta; única rota que exige sessão, validada no servidor.

A persistência usa Supabase Auth, PostgreSQL e RLS. A migração inicial versionada cria `profiles` e `lesson_completions`, com políticas isoladas por `auth.uid()`. A infraestrutura de progresso está implementada, mas, como ainda não há lições pedagógicas oficiais publicadas, a release não apresenta progresso oficial gerado por conclusão de lições.

Configuração necessária no dashboard do Supabase (Authentication → URL Configuration):

- **Redirect URLs** deve incluir `<origem-do-app>/auth/confirm**` **e** `<origem-do-app>/auth/recovery` — por exemplo, `https://<dominio-do-pwa>/auth/confirm**`, `https://<dominio-do-pwa>/auth/recovery`, e os equivalentes `http://localhost:3000/...` para desenvolvimento. O wildcard `**` após `/auth/confirm` é necessário porque o link de confirmação carrega `?next=<destino>` para preservar o destino pós-cadastro; `/auth/recovery` ignora `next` e não precisa de wildcard.
- **Confirm email** deve estar habilitado; caso contrário, o cadastro entra direto sem verificação.
- Nenhuma alteração de template de e-mail é necessária: os links padrão (`{{ .ConfirmationURL }}`) funcionam com os dois callbacks.

## Experiências implementadas

### Trilhas

`/trilhas` apresenta as trilhas de alfabeto manual e vocabulário básico, com módulos e lições organizados para progressão gradual. As páginas indicam honestamente quando os conteúdos estão em preparação, revisão ou validação. A publicação pedagógica depende da cadeia de validação correspondente.

### Demonstração guiada

`/laboratorio/experiencia` apresenta uma demonstração navegável do motor de aprendizagem, com etapas e exercícios ilustrativos. Ela demonstra o formato proposto, mas não é uma lição oficial e não gera progresso pedagógico oficial.

### Laboratórios e revisão

`/laboratorio` reúne experiências separadas da publicação oficial:

- Demonstração do motor de aprendizagem.
- Rascunhos de lições em revisão pedagógica.
- Curadoria do alfabeto manual.
- Laboratório experimental de mãos.
- Exemplos técnicos de interface de lição.

Essas rotas são intencionais e públicas para avaliação, mas não devem ser interpretadas como conteúdo pedagógico validado.

### Biblioteca Cultural e Explorar

`/explorar` e `/explorar/biblioteca` publicam registros culturais sob governança editorial. Nesta release há dois registros documentais publicados. Essa publicação não implica validação por especialistas, aprovação institucional externa ou validação pedagógica de conteúdos das trilhas.

### Visão computacional experimental

`/laboratorio/maos` usa MediaPipe no navegador para detectar e visualizar pontos de referência das mãos. O processamento da câmera ocorre localmente. O experimento não realiza reconhecimento de sinais, tradução automática, avaliação de fluência ou validação linguística de Libras.

## Service worker e fallback offline

O service worker (`public/sw.js`) implementa um baseline limitado:

- Manifest e ícones essenciais em cache.
- Assets estáticos, mídia permitida, marca e runtime MediaPipe com estratégias delimitadas.
- Navegações documentais sem cache de HTML personalizado.
- Fallback autocontido `offline.html` quando uma navegação falha por indisponibilidade de conexão.
- Rotas autenticadas não são interceptadas nem cacheadas.

O comportamento atual é fallback-only: não há sincronização offline de progresso nem experiência completa de aprendizagem offline.

## Harness manual de regressão em artifact prebuilt

Além da suíte padrão `npm run test:e2e`, existe um harness manual separado:

- `playwright.production.config.ts`
- `e2e-prod/explore-navigation.spec.ts`

Finalidade: validar a navegação da área **Explorar** em um artifact de produção previamente compilado com `SINALIZA_EXPLORE_LAUNCHED=true`, enquanto o servidor é iniciado sem essa variável. Isso reproduz a separação build-time/runtime usada em deploys prebuilt manuais e cobre acesso direto, reload e navegação client-side nas duas fichas culturais publicadas.

Execução esperada a partir de `apps/pwa`:

```bash
SINALIZA_EXPLORE_LAUNCHED=true npm run build
npx playwright test --config=playwright.production.config.ts
```

O próprio config inicia `npm run start` na porta `3101` com `SINALIZA_EXPLORE_LAUNCHED` removido do ambiente de shell do servidor. Essa remoção não impede que o Next.js carregue a variável de arquivos de ambiente do projeto. Em runtime de produção, as fontes aplicáveis incluem `.env.production.local`, `.env.local`, `.env.production` e `.env`; variáveis já presentes no processo continuam tendo precedência.

Para que o teste reproduza a separação build-time/runtime pretendida, `SINALIZA_EXPLORE_LAUNCHED` precisa estar ausente de todas essas fontes de runtime. Defini-la como `false` ou como string vazia não equivale a ausência: a variável continua definida para o processo. A atribuição `SINALIZA_EXPLORE_LAUNCHED=true npm run build` é necessária apenas no build e não deve ser repetida no runtime testado.

Uma forma segura e reproduzível é executar o harness em uma cópia isolada do aplicativo, criada em um diretório temporário novo e exclusivo para cada execução. Requisitos do exemplo: shell compatível com `sh`/`bash`, `mktemp`, `rsync`, `env`, Node.js e npm compatíveis com o projeto, `npx` e o browser Chromium do Playwright já instalado — se necessário, execute `npx playwright install chromium` antes dos testes. Não reutilize diretórios de execuções anteriores.

Execute o bloco abaixo a partir da raiz do repositório. Ele roda em subshell para que uma falha não encerre o shell interativo; `set -eu` reduz continuações implícitas, e as operações críticas também têm guardas explícitas:

```bash
(
  set -eu

  fail() {
    printf 'Erro: %s\n' "$1" >&2
    exit 1
  }

  for tool in mktemp rsync node npm npx env; do
    command -v "$tool" >/dev/null 2>&1 || fail "ferramenta necessária não encontrada: $tool"
  done

  source_dir="apps/pwa"
  [ -d "$source_dir" ] || fail "execute este bloco a partir da raiz do repositório; diretório não encontrado: $source_dir"
  [ -f "$source_dir/package.json" ] || fail "origem inválida: $source_dir/package.json não existe"
  [ -f "$source_dir/package-lock.json" ] || fail "origem inválida: $source_dir/package-lock.json não existe"
  [ -f "$source_dir/playwright.production.config.ts" ] || fail "origem inválida: $source_dir/playwright.production.config.ts não existe"
  [ -f "$source_dir/e2e-prod/explore-navigation.spec.ts" ] || fail "origem inválida: $source_dir/e2e-prod/explore-navigation.spec.ts não existe"

  if ! workdir="$(mktemp -d /tmp/sinaliza-pwa-prebuilt-regression.XXXXXX)"; then
    fail "não foi possível criar o diretório temporário"
  fi
  [ -n "$workdir" ] || fail "mktemp retornou um caminho vazio"
  case "$workdir" in
    /tmp/sinaliza-pwa-prebuilt-regression.*) ;;
    *) fail "diretório temporário inesperado: $workdir" ;;
  esac
  [ -d "$workdir" ] || fail "o diretório temporário não existe: $workdir"
  workdir_real="$(cd "$workdir" && pwd -P)" || fail "não foi possível validar o diretório temporário"

  printf 'Workspace isolado: %s\n' "$workdir"

  rsync -a \
    --exclude node_modules \
    --exclude .next \
    --include '.env.example' \
    --exclude '.env*' \
    "$source_dir"/ "$workdir"/ || fail "falha ao copiar o aplicativo para o workspace isolado"

  cd "$workdir" || fail "falha ao entrar no workspace isolado"
  [ "$(pwd -P)" = "$workdir_real" ] || fail "o diretório atual não corresponde ao workspace validado"

  npm ci || fail "falha na instalação das dependências"
  SINALIZA_EXPLORE_LAUNCHED=true npm run build || fail "falha no build de produção"
  env -u SINALIZA_EXPLORE_LAUNCHED npx playwright test --config=playwright.production.config.ts || fail "o harness de regressão falhou"
)
```

O `mktemp -d` cria um destino novo a cada execução, evitando `.env*` residuais de rodadas anteriores. O prefixo, a existência e o diretório de trabalho resultante são validados antes da cópia e depois do `cd`. O `rsync` preserva `.env.example`, mas exclui arquivos de ambiente reais. Como nenhum `.env*` aplicável ao runtime existe na cópia e tanto o harness quanto o servidor são executados sem `SINALIZA_EXPLORE_LAUNCHED`, a flag fica efetivamente ausente no runtime testado. A variável aparece somente no comando de build, onde é necessária. O exemplo não remove o diretório temporário ao final; inspecione-o e descarte-o manualmente quando apropriado, confirmando antes o caminho exato criado pelo `mktemp`.

Se o cenário exigir variáveis de um ambiente de teste, crie nessa cópia um `.env.local` somente com os valores necessários e omita a linha `SINALIZA_EXPLORE_LAUNCHED`; não use credenciais de produção e não remova arquivos de ambiente completos do checkout real.

Este harness não faz parte de `npm run test` nem de `npm run test:e2e`; ele é intencionalmente manual e depende do artifact prebuilt gerado no comando de build.

## Documentação relacionada

- [README principal do repositório](../../README.md)
- [Arquitetura](../../docs/architecture.md)
- [Visão do produto](../../docs/product-overview.md)
- [Supabase — migrações e verificação](../../supabase/README.md)
- [AGENTS.md](../../AGENTS.md) — restrições de produto, segurança, acessibilidade e conteúdo
