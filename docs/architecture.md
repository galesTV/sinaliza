# Sinaliza — Arquitetura do Sistema

## 1. Visão geral

O Sinaliza é um projeto de plataforma de aprendizagem de Língua Brasileira de Sinais (Libras), desenvolvido com uma abordagem incremental.

A arquitetura atual é composta por duas aplicações Next.js publicadas: a landing cinematográfica de apresentação do produto e o PWA de aprendizagem. O PWA implementa autenticação, modo visitante, estrutura de trilhas, demonstração guiada, laboratórios, Biblioteca Cultural, persistência inicial de progresso e experimentação com visão computacional no navegador. Os conteúdos pedagógicos oficiais das trilhas permanecem em preparação e validação.

O sistema está organizado em um monorepositório, permitindo manter diferentes aplicações e documentações dentro de uma estrutura compartilhada.

A arquitetura deverá evoluir conforme as necessidades reais do produto, priorizando separação de responsabilidades, manutenibilidade, escalabilidade e simplicidade operacional.

## 2. Estrutura do repositório

O projeto utiliza uma estrutura de monorepositório:

```text
sinaliza/
├── apps/
│   ├── landing/          # Landing page institucional (publicada)
│   └── pwa/              # Plataforma de aprendizagem instalável (publicada)
├── supabase/
│   ├── migrations/       # Migrações versionadas do banco
│   └── seed/             # Dados iniciais de desenvolvimento, quando houver
├── docs/
│   ├── product-overview.md
│   ├── product-scope.md
│   ├── architecture.md
│   ├── computer-vision-poc.md
│   └── decisions/        # Registros de decisões arquiteturais (ADRs)
├── AGENTS.md
├── .gitignore
└── README.md
```

### Responsabilidades

| Diretório | Responsabilidade |
|---|---|
| `apps/landing/` | Aplicação web de apresentação do Sinaliza. |
| `apps/pwa/` | Aplicação educacional (PWA) da plataforma de aprendizagem. |
| `supabase/` | Migrações e seed do banco de dados da plataforma. |
| `docs/` | Documentação de produto, arquitetura, decisões e experimentos técnicos. |
| Raiz do repositório | Configurações compartilhadas e documentação geral. |

O monorepositório é organizado **apenas por diretórios**: não há `package.json` raiz nem ferramenta de workspaces (npm workspaces, Turborepo). Cada aplicação em `apps/` é um pacote npm independente, com `package.json` e lockfile próprios, implantável de forma isolada. Essa decisão está registrada em [ADR 0001](decisions/0001-monorepo-layout-sem-workspaces.md).

Um diretório `packages/shared/` somente será criado quando existir código efetivamente compartilhado entre as aplicações; não será criado de forma especulativa.

## 3. Arquitetura atual

### 3.1. Landing page

A landing page é a aplicação institucional, implementada e publicada.

**URL de produção:** https://sinaliza-eta.vercel.app/

Sua responsabilidade é apresentar a proposta do Sinaliza, a experiência atual da plataforma e a experimentação com visão computacional, com links para o PWA publicado.

### 3.2. Stack tecnológica

| Tecnologia | Responsabilidade |
|---|---|
| Next.js 16.4.5 | Framework da aplicação web (App Router, Turbopack, Cache Components). |
| React 19.3 | Construção da interface. |
| TypeScript | Tipagem estática e segurança durante o desenvolvimento (modo `strict`). |
| Tailwind CSS 4 | Estilização e sistema visual, via `@tailwindcss/turbopack`. |
| Three.js | Elementos e experiências visuais tridimensionais. |
| npm | Gerenciador de pacotes (lockfile versionado). |
| Node.js | Runtime de desenvolvimento/build. Requisito do Next.js 16: `>=20.9.0`; verificado na VM do Devin com `v24.22.2` via nvm. |
| Vercel | Hospedagem e publicação da landing page. |

### 3.3. Organização da aplicação

A aplicação utiliza Next.js com App Router.

A estrutura de páginas e recursos segue as convenções do diretório `src/app/`.

A implementação prioriza:

- Server Components por padrão.
- Client Components somente quando necessários para interatividade.
- Componentização e separação de responsabilidades.
- Tipagem com TypeScript.
- Responsividade e acessibilidade.
- Animações com atenção à preferência por movimento reduzido.
- Otimização de recursos e carregamento.

A landing page também utiliza recursos nativos do Next.js para disponibilizar metadados e arquivos de SEO, incluindo `robots.ts` e `sitemap.ts`.

## 4. Prova de conceito de visão computacional

A experimentação com visão computacional começou em uma prova de conceito separada da aplicação web.

**Repositório experimental:** `sinaliza-poc`

**Ambiente:** Python 3.13.7.

### 4.1. Tecnologias

| Tecnologia | Responsabilidade |
|---|---|
| Python | Linguagem utilizada no experimento. |
| MediaPipe Hand Landmarker | Detecção e localização de pontos de referência das mãos. |
| OpenCV | Captura e processamento de imagens da câmera. |

### 4.2. Fluxo experimental

O fluxo da prova de conceito histórica é:

1. Captura de imagens pela webcam.
2. Processamento dos quadros com OpenCV.
3. Detecção das mãos com MediaPipe.
4. Extração dos landmarks.
5. Cálculo de características geométricas selecionadas.
6. Utilização dessas características em experimentos de análise.

As características geométricas incluem medidas relativas e proporções normalizadas, buscando reduzir a dependência de distâncias absolutas e diferenças de escala.

### 4.3. Limitações e relação com a release atual

A prova de conceito em Python é um artefato histórico independente. Ela orientou a investigação técnica, mas não é o componente executado no produto.

Na release atual, existe um experimento separado implementado no navegador do PWA, em `/laboratorio/maos`, com MediaPipe auto-hospedado e processamento local da câmera. Esse laboratório detecta e visualiza pontos de referência das mãos e oferece uma prática guiada simples de posicionamento/estabilidade. Ele não realiza reconhecimento completo de sinais, classificação linguística, tradução automática de Libras ou avaliação de fluência.

Uma eventual evolução para feedback educacional validado depende de validações técnicas, pedagógicas e linguísticas.

## 5. Arquitetura da plataforma (PWA)

A plataforma de aprendizagem é implementada em `apps/pwa/` como uma aplicação Next.js independente e publicada, reutilizando as mesmas versões principais da landing page (ver [ADR 0002](decisions/0002-backend-supabase.md)). As camadas abaixo descrevem o estado implementado, com pendências explicitamente indicadas.

### 5.1. Camada de apresentação

Responsável pela experiência do estudante, implementada com App Router (Server Components por padrão, Client Components apenas onde a interatividade exige):

- Autenticação e páginas públicas.
- Dashboard educacional.
- Trilhas, módulos, lições e exercícios.
- Visualização de progresso e gamificação.
- Prática experimental com câmera.

### 5.2. Camada de aplicação e regras de negócio

Responsável por coordenar as operações do produto, implementada em módulos tipados dentro da própria aplicação Next.js — principalmente `src/lib/` e `src/data/`, consumidos por Server Components, Client Components e código server-side onde necessário — sem serviço de backend dedicado:

- Gerenciamento de usuários e perfis.
- Organização de trilhas, módulos e lições.
- Controle de atividades e exercícios.
- Registro de tentativas e resultados.
- Acompanhamento da evolução do estudante.

As regras de negócio ficam separadas das particularidades da interface e da persistência.

### 5.3. Camada de dados (Supabase)

Responsável pela persistência das informações da plataforma (ver [ADR 0002](decisions/0002-backend-supabase.md)):

- **PostgreSQL** para o escopo de persistência atualmente implementado: perfis (`profiles`) e conclusões de lições (`lesson_completions`). Catálogos editoriais e conteúdos de lições permanecem como dados tipados locais nesta release; uma eventual migração de conteúdo educacional para banco dependerá de decisão e modelagem futuras.
- **Migrações versionadas** em `supabase/migrations/` — nenhuma alteração de schema fora de migração.
- **RLS habilitado** nas tabelas implementadas. No schema atual, dados pessoais/progresso (`profiles`, `lesson_completions`) são isolados por usuário via `auth.uid()`. Se futuras tabelas de conteúdo educacional forem criadas, elas deverão usar políticas próprias de leitura pública ou autenticada e escrita administrativa — sem aplicar uma política genérica de propriedade a todas as tabelas.
- **Chaves de API:** seguir a nomenclatura atual do Supabase — chave *publishable* (`sb_publishable_...`, sucessora da `anon`) apenas em variáveis `NEXT_PUBLIC_*`, e chaves *secret* (`sb_secret_...`, sucessoras da `service_role`) somente no servidor. Nenhuma chave secreta pode ser exposta ao navegador ou contornar RLS no código da aplicação.
- **Storage** somente quando houver necessidade real de mídia; não há uso implementado nesta release.

### 5.4. Camada de visão computacional (navegador)

Responsável pela experimentação com prática assistida por câmera, implementada no laboratório `/laboratorio/maos`:

- MediaPipe executado **localmente no navegador** para detecção de mãos e extração dos 21 landmarks — sem envio de imagens ao backend.
- Runtime WASM e modelo auto-hospedados em `public/mediapipe/`, com proveniência, licença e checksum documentados.
- Visualização dos landmarks e prática guiada simples de posicionamento/estabilidade da mão.
- Comunicação honesta das limitações: o experimento não classifica sinais, não avalia fluência e não equivale a compreensão linguística de Libras.

Responsabilidades bem delimitadas, evitando acoplamento com a interface e com as regras de negócio.

### 5.5. Capacidades de PWA

- Web app manifest, ícones PNG e maskable, cores de tema e instalabilidade — **implementado**; verificação da instalação em dispositivo físico permanece pendente.
- Service worker com precache delimitado de recursos essenciais, cache controlado de recursos estáticos/mídia permitida e fallback offline — **implementado** (`apps/pwa/public/sw.js` + `offline.html`). Navegações documentais não viram cache de HTML personalizado.
- Sincronização de progresso feito offline: **não implementada nesta release**. Uma evolução futura precisará tratar submissões duplicadas e atualizações conflitantes.
- A experiência educacional permanece utilizável sem câmera e com funcionalidade offline básica — sem promessas de sincronização completa não implementada.

### 5.6. Hierarquia educacional

Trilha de aprendizagem → módulos → lições → exercícios. Conteúdo inicial: alfabeto manual e vocabulário básico de Libras (ver [product-scope.md](product-scope.md)).

## 6. Diretrizes arquiteturais

A evolução do sistema deverá seguir estas diretrizes:

### Separação de responsabilidades

Cada componente deve possuir responsabilidades claras, reduzindo o acoplamento e facilitando manutenção e testes.

### Evolução incremental

A arquitetura deve atender às necessidades atuais sem introduzir complexidade prematura.

### Tipagem e previsibilidade

O uso de contratos bem definidos e tipagem estática deve contribuir para reduzir inconsistências entre componentes.

### Segurança e privacidade

Dados pessoais e informações relacionadas à prática dos estudantes deverão ser tratados com cuidado, considerando minimização de coleta, proteção de dados e transparência.

### Acessibilidade

As decisões técnicas devem considerar acessibilidade desde o início, e não apenas como uma etapa posterior de acabamento.

### Testabilidade

As regras de negócio e os componentes críticos deverão ser desenvolvidos de forma que possam ser testados independentemente sempre que possível.

## 7. Publicação e ambientes

### Ambientes atuais

A landing page está publicada na Vercel, em projeto próprio com Root Directory `apps/landing`, em <https://sinaliza-eta.vercel.app/>.

O PWA está publicado em um **segundo projeto na Vercel** (`sinaliza-pwa`), em <https://sinaliza-pwa.vercel.app/>, preservando integralmente a configuração e o deploy da landing (ver [ADR 0003](decisions/0003-deploy-vercel-dois-projetos.md)). A configuração documentada usa Root Directory `apps/pwa`; operacionalmente, o projeto não aparece entre os projetos com integração Git ativa da conta Vercel, então o deploy de produção é manual a partir de `apps/pwa`.

#### Deploy manual do PWA e mídias restritas

O fluxo operacional atual do PWA usa deploy manual executado **com `apps/pwa` como diretório de trabalho** (por exemplo, `cd apps/pwa && vercel deploy --prod`). Por isso, as regras de exclusão do upload manual ficam em `apps/pwa/.vercelignore`, não apenas no `.gitignore` do repositório. Executar a CLI a partir da raiz do monorepositório não é o fluxo suportado: nesse caso as regras relativas a `apps/pwa` não devem ser presumidas como proteção.

As quatro fotografias Fiocruz de revisão pedagógica local — `public/media/alfabeto/primeiros-passos/letra-a.jpg`, `letra-b.jpg`, `letra-i.jpg` e `letra-l.jpg` — não têm redistribuição pública autorizada. Elas são excluídas explicitamente do Git e do upload manual da Vercel. A exclusão é intencionalmente limitada a esses arquivos: outras mídias do alfabeto não devem ser bloqueadas quando houver licença legítima. Esses caminhos ficam reservados às fotos restritas enquanto durar essa condição; substitutas licenciadas ou produção própria devem usar caminhos novos e versionados. Se exatamente esses mesmos arquivos vierem a ser licenciados, a remoção deliberada das regras deverá fazer parte do PR de licenciamento.

`.vercelignore` reduz o risco de upload acidental dos arquivos-fonte em um deploy manual, mas **não é garantia universal** contra artefatos já compilados. Se `vercel build`, `next build` ou outro empacotamento local for executado em uma worktree contendo as fotos, o artefato/prebuilt pode já incorporá-las antes do upload. Builds e deploys de release devem partir de uma worktree ou clone limpo, sincronizado com o commit pretendido e sem materiais restritos. Antes de um deploy de release, conferir também que `.next/` e `.vercel/output/` não foram produzidos em um diretório contendo essas mídias.

### Ambientes de validação

- Ambientes locais, previews e verificações adicionais de produção serão detalhados conforme a evolução operacional da plataforma.

## 8. Decisões técnicas e pontos em aberto

As decisões abaixo registram o estado atual do projeto. Decisões marcadas como "proposta" aguardam aprovação do owner.

| Tema | Situação |
|---|---|
| Organização em monorepositório | Definida (apenas diretórios, sem workspaces — ADR 0001) |
| Framework da landing page | Next.js 16 (App Router, Turbopack, Cache Components) |
| Linguagem principal | TypeScript |
| Hospedagem da landing page | Vercel (projeto próprio, Root Directory `apps/landing`) |
| Separação da PoC Python | Definida |
| Framework da plataforma de aprendizagem | Definida: Next.js 16 + React 19 em `apps/pwa` (mesmas versões da landing) |
| Backend e API | Implementação inicial presente: Supabase + funcionalidade server-side do Next.js; ADR 0002 preserva o registro arquitetural |
| Banco de dados | Implementação inicial presente: PostgreSQL via Supabase, migração versionada para `profiles` e `lesson_completions` — ADR 0002/0004 |
| Autenticação | Implementada com Supabase Auth — ADR 0002/0004 |
| Deploy do PWA | Definida: projeto Vercel separado, Root Directory documentado `apps/pwa` — ADR 0003; sem integração Git ativa verificada, deploy de produção manual |
| Integração da visão computacional | Implementada como laboratório experimental no navegador, sem reconhecimento linguístico validado |
| Estratégia de armazenamento de imagens e vídeos | Em aberto (Supabase Storage quando necessário) |
| Infraestrutura de serviços | Sem serviço dedicado no MVP atual |

Novas decisões deverão ser registradas em `docs/decisions/` e atualizadas conforme o projeto evoluir.

## 9. Próximas evoluções arquiteturais

As próximas etapas técnicas deverão contemplar:

1. Validação e publicação gradual dos conteúdos pedagógicos oficiais das trilhas.
2. Avaliação de se/como conteúdos educacionais devem migrar dos catálogos tipados locais para persistência em banco.
3. Evolução do acompanhamento de progresso e da gamificação quando houver lições oficiais publicadas.
4. Validação técnica, pedagógica e linguística antes de qualquer feedback educacional baseado em visão computacional.
5. Avaliação de sincronização offline de progresso, incluindo conflitos e submissões duplicadas.
6. Evolução de estratégias de testes, observabilidade e implantação conforme necessidades reais.

Essas etapas não representam funcionalidades já implementadas. São diretrizes para orientar o planejamento técnico.

---

**Sinaliza — arquitetura evolutiva para uma experiência de aprendizagem acessível, prática e inclusiva.**
