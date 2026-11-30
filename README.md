<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/landing/public/brand/sinaliza-horizontal.svg" />
    <source media="(prefers-color-scheme: light)" srcset="apps/pwa/public/brand/sinaliza-horizontal-light.svg" />
    <img src="apps/pwa/public/brand/sinaliza-horizontal-light.svg" alt="Sinaliza" width="300" />
  </picture>
</p>

<p align="center">
  <img src="docs/assets/readme/banner-constelacao.svg" alt="" width="960" />
</p>

<h1 align="center">Aprender Libras. Praticar. Evoluir.</h1>

<p align="center">
  Uma plataforma de aprendizagem de Libras com trilhas educacionais, prática guiada e um laboratório experimental de visão computacional.
</p>

<p align="center">
  <strong>HackBrasil 2026 · Trilha Acesso à educação</strong>
</p>

<p align="center">
  <strong><a href="https://sinaliza-eta.vercel.app/">Landing</a> · <a href="https://sinaliza-pwa.vercel.app/">Plataforma</a> · <a href="https://youtu.be/W68F_DgpadM">Vídeo oficial</a></strong>
</p>

## Vídeo oficial

<p align="center">
  <a href="https://youtu.be/W68F_DgpadM"><img src="docs/assets/readme/thumbnail-d-constellation.jpg" alt="Assistir ao vídeo oficial do Sinaliza no YouTube" width="720" /></a>
</p>

Apresentação submetida ao HackBrasil em 30/11/2026. [Assistir no YouTube](https://youtu.be/W68F_DgpadM).

[Estado do MVP](#estado-atual-do-mvp) · [Arquitetura](#arquitetura-e-tecnologias) · [Execução local](#execução-local) · [Homologação](#qualidade-e-release-de-28112026)

## Acesso rápido para avaliação

| Destino | Link |
| --- | --- |
| Landing cinematográfica | [Abrir a landing](https://sinaliza-eta.vercel.app/) |
| Plataforma | [Abrir a plataforma](https://sinaliza-pwa.vercel.app/) |
| Trilhas | [Ver trilhas](https://sinaliza-pwa.vercel.app/trilhas) |
| Experiência guiada | [Iniciar a demonstração](https://sinaliza-pwa.vercel.app/laboratorio/experiencia) |
| Laboratório | [Abrir o laboratório experimental](https://sinaliza-pwa.vercel.app/laboratorio) |
| Biblioteca Cultural | [Explorar a Biblioteca Cultural](https://sinaliza-pwa.vercel.app/explorar/biblioteca) |

## Sobre o projeto

O acesso a experiências estruturadas de aprendizagem de Língua Brasileira de Sinais (Libras) ainda pode ser limitado pela disponibilidade de materiais, oportunidades de prática e continuidade de estudo.

O Sinaliza propõe uma experiência digital para apoiar os primeiros passos nesse aprendizado: organizar conteúdos em trilhas, apresentar práticas interativas e experimentar tecnologias que possam oferecer apoio visual durante atividades.

O Sinaliza é uma **plataforma de aprendizagem**, não um tradutor de Libras. A tecnologia é usada como apoio educacional e não substitui professores, intérpretes, interação humana, mediação pedagógica ou a vivência cultural da comunidade surda.

## Experiência do usuário

A entrega atual é composta por duas aplicações publicadas.

### Landing cinematográfica

A landing apresenta o projeto em uma narrativa visual em cinco atos, conectando a proposta educacional, a experiência da plataforma e a experimentação com visão computacional.

### PWA de aprendizagem

O PWA — aplicativo web instalável — reúne:

- Estrutura de trilhas de **alfabeto manual** e **vocabulário básico**, com módulos e lições organizados para evolução gradual.
- Experiência guiada demonstrativa, com etapas e exercícios que apresentam o formato de aprendizagem sem registrar progresso oficial.
- Laboratório experimental de visão computacional para detecção e visualização de pontos de referência das mãos no navegador.
- Área **Explorar** e **Biblioteca Cultural**, com publicação controlada por governança editorial.
- Autenticação com Supabase e área de conta.
- Progresso local para visitantes e base de persistência para usuários autenticados, dentro da arquitetura implementada.
- Temas visuais e interface responsiva.
- Fallback offline: uma página de contingência exibida quando a navegação não pode ser carregada sem conexão.

Nesta release, as trilhas possuem estrutura de módulos e lições implementada, mas os conteúdos pedagógicos oficiais ainda estão em preparação e validação. A experiência guiada demonstra o formato de aprendizagem proposto sem registrar progresso oficial.

## Demonstração visual

### Pôster da landing cinematográfica

![Pôster cinematográfico da landing do Sinaliza](apps/landing/public/experience-v4/cinematic-poster.webp)

Arte editorial da narrativa em cinco atos.

### Painel e laboratório da PWA

![Painel inicial da plataforma Sinaliza em desktop](apps/landing/public/experience-v4/learning/dashboard.webp)

O painel reúne atalhos para as trilhas, a prática e os demais recursos da plataforma.

![Laboratório experimental de mãos do Sinaliza em desktop](apps/landing/public/experience-v4/practice/lab.webp)

O laboratório exibe pontos de referência das mãos detectados no navegador.

## Estado atual do MVP

| Área | Estado atual |
| --- | --- |
| Landing cinematográfica | Publicada em produção |
| PWA instalável | Publicado em produção |
| Estrutura de trilhas e módulos | Implementada |
| Conteúdo pedagógico oficial das trilhas | Em preparação e validação |
| Experiência guiada | Disponível como demonstração, sem progresso oficial |
| Laboratório de visão computacional | Disponível como recurso experimental |
| Explorar e Biblioteca Cultural | Disponíveis com publicação controlada |
| Autenticação e conta | Implementadas com Supabase |
| Progresso | Infraestrutura implementada; ainda não há lições oficiais publicadas para gerar progresso por conclusão |
| Temas visuais | Disponíveis |
| Offline | Fallback-only para navegação |
| Reconhecimento linguístico de Libras | Não implementado |

## Responsabilidade pedagógica e cultural

Libras é uma língua visual-espacial, com estrutura gramatical própria e centralidade cultural para a comunidade surda. Por isso, o Sinaliza trata conteúdo educacional, validação e mídia como responsabilidades distintas da implementação técnica.

Os princípios adotados no projeto incluem:

- Respeito à comunidade surda e à dimensão cultural da língua.
- Rastreabilidade de fontes e referências utilizadas no planejamento de conteúdos.
- Separação entre rascunho, revisão técnica, revisão editorial e validação especializada.
- Proteção de conteúdos que ainda não foram aprovados para publicação.
- Controle de direitos de uso de imagens, vídeos e demais mídias.
- Separação explícita entre experimentação tecnológica e validação linguística ou pedagógica.

A Biblioteca Cultural publicada nesta release contém dois registros disponibilizados por governança documental. Isso não deve ser interpretado como validação especializada de conteúdo pedagógico nem como aprovação institucional externa.

## Arquitetura e tecnologias

O repositório é um monorepo organizado por diretórios, sem workspaces npm ou Turborepo. Cada aplicação possui `package.json` e lockfile próprios e é publicada como projeto independente na Vercel.

<p align="center">
  <img src="docs/assets/readme/arquitetura.svg" alt="Fluxo da landing para a PWA, que usa Supabase, MediaPipe local e um service worker" width="440" />
</p>

A landing encaminha o visitante para a PWA. A plataforma usa Supabase para autenticação e dados com RLS, MediaPipe para processamento local no navegador e um service worker para oferecer uma página de contingência offline.

| Camada | Tecnologias e responsabilidades |
| --- | --- |
| Landing | Next.js 16.4.5, React 19.3.0, TypeScript, Tailwind CSS 4 e Three.js |
| PWA | Next.js 16.4.5, React 19.3.0, TypeScript, Tailwind CSS 4, Vitest e Playwright |
| Backend e dados | Supabase Auth, PostgreSQL, Row Level Security e migrações versionadas |
| Visão computacional | MediaPipe Tasks Vision executado localmente no navegador |
| PWA/offline | Manifest, ícones, service worker e fallback offline |
| Publicação | Dois projetos Vercel independentes: landing e PWA |

O processamento da câmera no laboratório ocorre no navegador. O experimento não envia vídeo para um backend de reconhecimento.

## Estrutura do repositório

```text
sinaliza/
├── apps/
│   ├── landing/          # Landing page cinematográfica
│   └── pwa/              # Plataforma de aprendizagem instalável
├── supabase/
│   ├── migrations/       # Migrações versionadas
│   ├── seed/             # Dados de desenvolvimento
│   ├── tests/            # Testes de banco
│   └── verification/     # Verificações pós-deploy
├── docs/
│   ├── decisions/        # Registros de decisões arquiteturais
│   └── security/         # Verificações e documentação de segurança
├── infra/
│   └── vercel/           # Documentação e scripts de infraestrutura Vercel
├── AGENTS.md             # Regras de produto, segurança e engenharia
└── README.md
```

## Execução local

### Pré-requisitos

- Node.js em versão compatível com Next.js 16 e com a suíte de testes da PWA. A release foi verificada com Node.js `v24.22.2`; a documentação da PWA registra `>=22.12.0` como requisito prático da suíte.
- npm.

### Clonagem

A partir do diretório em que o repositório será criado:

```bash
git clone https://github.com/galesTV/sinaliza.git
cd sinaliza
```

Os comandos abaixo assumem que você está na raiz do repositório.

### Instalação das aplicações

```bash
cd apps/landing
npm ci
```

```bash
cd ../pwa
npm ci
```

### Executar a landing

A partir da raiz do repositório:

```bash
cd apps/landing
npm run dev
```

A landing usa a porta padrão `3000`: [http://localhost:3000](http://localhost:3000).

### Executar a PWA

Em outro terminal, a partir da raiz do repositório:

```bash
cd apps/pwa
npm run dev -- -p 3001
```

A PWA fica disponível em [http://localhost:3001](http://localhost:3001).

Também é possível executar a PWA na porta padrão `3000` com `npm run dev` quando a landing não estiver usando essa porta.

### Integração entre landing e PWA em desenvolvimento

Nesta release, os links da landing para a plataforma apontam para o endereço público de produção da PWA. Não existe uma variável de ambiente pública implementada para redirecionar esses links para uma PWA local sem alterar código.

Assim, uma execução local da landing continua direcionando os CTAs para a PWA publicada. Para inspecionar a PWA local, acesse diretamente o endereço local correspondente, como `http://localhost:3001`.

### Configuração de ambiente da PWA

A PWA pode ser executada em modo visitante sem credenciais do Supabase. Nesse modo, o progresso fica restrito ao armazenamento local do navegador e o aplicativo não executa chamadas ao Supabase.

Para configurar autenticação e persistência em um projeto Supabase próprio:

```bash
cd apps/pwa
cp .env.example .env.local
```

Variáveis de ambiente documentadas para a PWA:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxx
SINALIZA_EXPLORE_LAUNCHED=true
```

`SINALIZA_EXPLORE_LAUNCHED=true` é necessário para reproduzir localmente a navegação pública da área Explorar, conforme a publicação atual. A entrada só aparece quando também existe pelo menos um registro cultural publicável.

Para habilitar a área Explorar em modo visitante, sem credenciais do Supabase, deixe as duas variáveis `NEXT_PUBLIC_SUPABASE_*` ausentes ou com placeholders e configure apenas a liberação editorial no `.env.local`:

```bash
SINALIZA_EXPLORE_LAUNCHED=true
```

Reinicie o servidor de desenvolvimento após alterar `.env.local`. Como as credenciais do Supabase continuam ausentes ou em placeholder, a aplicação permanece em modo visitante e não executa chamadas ao Supabase.

Para usar autenticação e persistência reais, preencha os valores de Supabase com os dados do seu próprio projeto. Somente a chave publishable pode aparecer em variáveis `NEXT_PUBLIC_*`; chaves secretas nunca devem ser expostas ao navegador nem commitadas.

A configuração operacional do banco usa migrações versionadas em `supabase/migrations/`. Consulte `supabase/README.md` antes de alterar schema ou executar migrações.

### Qualidade

Em uma instalação limpa, gere primeiro os tipos do Next.js antes da verificação TypeScript. O comando `next typegen` cria `next-env.d.ts` e os tipos de rotas em `.next/`, que não são arquivos versionados.

Na landing:

```bash
cd apps/landing
npx next typegen
npm run lint
npx tsc --noEmit
npm run build
```

Na PWA:

```bash
cd apps/pwa
npx next typegen
npm run lint
npx tsc --noEmit
npm run test
npm run build
```

Para a suíte end-to-end da PWA, instale os navegadores do Playwright na primeira execução, se ainda não estiverem disponíveis:

```bash
cd apps/pwa
npx playwright install chromium
npm run test:e2e
```

`npm run test:e2e` inicia automaticamente o servidor de desenvolvimento na porta `3100`, conforme `apps/pwa/playwright.config.ts`.

## Qualidade e release de 28/11/2026

> [!NOTE]
> Registro da homologação técnica de **28/11/2026** para o HackBrasil 2026. A validação especializada dos conteúdos pedagógicos segue em preparação.

| Verificação | Resultado |
| --- | --- |
| Testes unitários da PWA | 888/888 aprovados |
| Homologação física da PWA | 15/15 verificações aprovadas |
| Homologação visual da landing | 10/10 verificações aprovadas |
| Landing em produção | Publicada e homologada |
| PWA em produção | Publicado e homologado |

Esses números representam o resultado histórico dessa release. Não são métricas dinâmicas de CI nem garantia permanente após alterações futuras.

## Limitações conhecidas

- As trilhas possuem conteúdos em preparação e validação.
- A visão computacional é experimental.
- Não há reconhecimento ou avaliação linguística validada de Libras.
- A qualidade da detecção e visualização em dispositivos móveis ainda está em evolução.
- O suporte offline é fallback-only; não há aprendizagem offline completa.
- Conteúdos que exigem validação especializada permanecem protegidos até sua aprovação.
- A Biblioteca Cultural possui dois registros publicados por governança documental, sem alegação de validação especializada.

## Roadmap

Entregas realizadas nesta release:

- Landing cinematográfica publicada.
- PWA instalável publicado.
- Estrutura de trilhas, autenticação, experiência guiada, laboratório e Biblioteca Cultural.
- Fallback offline e service worker revisado.
- Publicação controlada da landing e deployment prebuilt da PWA.

Evoluções futuras, sem prazos prometidos:

- Validação e publicação gradual de conteúdos das trilhas.
- Ampliação do alfabeto manual e do vocabulário básico.
- Evolução da prática com visão computacional.
- Expansão responsável da Biblioteca Cultural.
- Aprimoramento de acessibilidade, experiência mobile e qualidade da visualização de mãos.
- Evolução do suporte offline.

## Documentação

Documentos técnicos e de decisão relevantes:

- [AGENTS.md](AGENTS.md) — regras de produto, segurança, acessibilidade, conteúdo e engenharia.
- [ADR 0001 — Monorepo por diretórios](docs/decisions/0001-monorepo-layout-sem-workspaces.md)
- [ADR 0002 — Backend com Supabase](docs/decisions/0002-backend-supabase.md)
- [ADR 0003 — Deploy em dois projetos Vercel](docs/decisions/0003-deploy-vercel-dois-projetos.md)
- [ADR 0004 — Autenticação e progresso no Supabase](docs/decisions/0004-auth-e-progresso-supabase.md)
- [ADR 0005 — Catálogo cultural local e fail-closed](docs/decisions/0005-catalogo-cultural-explorar.md)
- [Prova de conceito de visão computacional](docs/computer-vision-poc.md) — experimento histórico independente que orientou a investigação técnica.
- [Supabase — banco de dados](supabase/README.md) — fluxo de migrações, testes e verificações.

Documentos de visão de produto mais antigos podem preservar o estado do projeto em fases anteriores. O estado público atual é o descrito neste README.

## Autoria, créditos e licença

Projeto desenvolvido por [galesTV](https://github.com/galesTV).

O Sinaliza utiliza tecnologias e recursos de código aberto, incluindo Next.js, React, Tailwind CSS, Three.js, Supabase, MediaPipe, Vitest e Playwright, cada um sujeito às suas próprias licenças e termos.

Este repositório permanece publicamente acessível para avaliação. Os jurados do HackBrasil estão expressamente autorizados a acessar, ler, clonar, executar e testar o código-fonte para fins de avaliação da competição.

Essa autorização não constitui uma licença open-source geral nem concede automaticamente direitos de exploração comercial ou redistribuição pública. O projeto ainda não possui um arquivo `LICENSE`, e o licenciamento definitivo do código autoral, da identidade visual e do conteúdo educacional será avaliado posteriormente.

As dependências e os materiais de terceiros permanecem sujeitos às suas respectivas licenças e termos. Código-fonte, identidade visual, conteúdo pedagógico e mídias de terceiros não devem ser presumidos como compartilhando uma mesma licença.

---

_Sinaliza — tecnologia como ferramenta para apoiar o acesso à aprendizagem de Libras, com responsabilidade pedagógica, cultural e técnica._
