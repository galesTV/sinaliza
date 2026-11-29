# Sinaliza — Visão do Produto

## 1. Visão geral

O **Sinaliza** é uma plataforma digital de aprendizagem de Língua Brasileira de Sinais (Libras), criada para tornar o aprendizado mais acessível, interativo e prático.

A proposta combina conteúdos educacionais estruturados, atividades de aprendizagem e experimentação com visão computacional para apoiar o desenvolvimento gradual do conhecimento em Libras.

O projeto busca aproximar educação, tecnologia e inclusão, utilizando recursos digitais para incentivar o contato com a língua e a prática do que foi aprendido.

A tecnologia é uma ferramenta de apoio: ela não substitui a interação humana, o contato com pessoas surdas, professores, intérpretes ou a vivência cultural da comunidade surda.

O Sinaliza é uma **plataforma de aprendizagem**, não um tradutor de Libras nem um sistema de reconhecimento linguístico.

## 2. Problema

O acesso ao aprendizado de Libras pode ser limitado por fatores como disponibilidade de materiais didáticos, oportunidades de prática e acesso a experiências de aprendizagem estruturadas.

Além de conhecer sinais e configurações das mãos, aprender uma língua exige contexto, continuidade, compreensão e contato com sua dimensão cultural.

O Sinaliza busca contribuir para esse cenário por meio de uma experiência digital que organize o aprendizado em etapas e incentive a prática contínua.

## 3. Objetivo

Desenvolver uma plataforma de aprendizagem de Libras que permita ao estudante:

- Conhecer sinais e conceitos fundamentais da língua.
- Aprender por meio de conteúdos visuais e organizados.
- Praticar o conhecimento adquirido com atividades interativas.
- Acompanhar sua evolução ao longo do aprendizado.
- Experimentar recursos tecnológicos que possam oferecer apoio visual durante a prática.

## 4. Público-alvo

O público inicial é composto por pessoas interessadas em começar a aprender Libras, especialmente iniciantes que procuram uma experiência digital acessível e organizada.

A plataforma pretende atender estudantes sem conhecimento prévio ou com conhecimento básico da língua.

## 5. Proposta de valor

O Sinaliza integra três dimensões:

### Aprender

Apresentar conteúdos visuais e progressivos, organizados para facilitar o primeiro contato com Libras.

### Praticar

Oferecer exercícios e atividades contextualizadas para reforçar o conhecimento adquirido.

### Evoluir

Incentivar a continuidade do aprendizado por meio do acompanhamento de progresso e de elementos de gamificação.

A visão computacional é investigada como complemento experimental dessas experiências, oferecendo visualização e análise geométrica de características das mãos durante atividades práticas.

## 6. Estado atual da release

A release atual do HackBrasil 2026 é composta por duas aplicações publicadas:

- **Landing cinematográfica:** [https://sinaliza-eta.vercel.app/](https://sinaliza-eta.vercel.app/)
- **PWA de aprendizagem:** [https://sinaliza-pwa.vercel.app/](https://sinaliza-pwa.vercel.app/)

| Área | Estado atual |
| --- | --- |
| Estrutura de trilhas | Implementada para alfabeto manual e vocabulário básico |
| Conteúdo pedagógico oficial | Em preparação e validação; ainda não há lições oficiais publicadas |
| Demonstração guiada | Disponível como demonstração do formato de aprendizagem, sem progresso pedagógico oficial |
| Autenticação e conta | Implementadas com Supabase |
| Modo visitante | Disponível sem credenciais, com progresso local no navegador |
| Persistência de progresso | Infraestrutura implementada com Supabase e RLS; ainda sem lições oficiais publicadas para gerar progresso por conclusão |
| Laboratório de visão computacional | Disponível como recurso experimental no navegador |
| Biblioteca Cultural | Dois registros documentais publicados por governança documental |
| PWA instalável | Implementado e publicado |
| Offline | Fallback de indisponibilidade de conexão, sem aprendizagem offline completa |
| Reconhecimento linguístico de Libras | Não implementado |

A publicação documental da Biblioteca Cultural não implica validação por especialistas, aprovação institucional externa ou validação pedagógica dos conteúdos das trilhas.

## 7. Escopo inicial

O escopo pedagógico inicial está concentrado em dois conjuntos de conteúdo:

- **Alfabeto manual:** aprendizagem das letras representadas pelo alfabeto manual de Libras.
- **Vocabulário básico:** introdução a sinais de uso cotidiano, organizados por temas e contextos.

A experiência prioriza compreensão e prática gradual, evitando apresentar o aprendizado de uma língua como simples memorização de gestos.

Nesta release, a estrutura de módulos e lições já está implementada. Os conteúdos oficiais permanecem em preparação, revisão e validação antes da publicação pedagógica.

## 8. Experiências disponíveis

### 8.1. Trilhas

A área de trilhas apresenta a organização prevista de módulos e lições para alfabeto manual e vocabulário básico. O status dos conteúdos é comunicado de forma explícita quando ainda estão em preparação ou validação.

### 8.2. Demonstração guiada

A demonstração guiada apresenta o formato de aprendizagem proposto, com etapas e exercícios ilustrativos. Ela é navegável, mas não é uma lição pedagógica oficial e não registra progresso oficial.

### 8.3. Laboratórios

Os laboratórios reúnem demonstrações técnicas, ferramentas de revisão e experimentos de interface. Eles são intencionais para avaliação e desenvolvimento, mas não devem ser confundidos com a experiência pedagógica oficial publicada.

### 8.4. Biblioteca Cultural

A Biblioteca Cultural publica registros culturais sob governança editorial. Nesta release há dois registros documentais publicados: Literatura em Libras e Contação de Histórias.

### 8.5. Conta e progresso

A autenticação e a área de conta estão implementadas. O modo visitante permite uso sem credenciais, com armazenamento local. Para usuários autenticados, existe base de persistência com Supabase e regras de RLS. Como ainda não há lições oficiais publicadas, o produto não apresenta progresso pedagógico oficial por conclusão nesta release.

## 9. Visão computacional

A visão computacional é uma possibilidade tecnológica de diferenciação do Sinaliza e atualmente está disponível como experimento no navegador.

A investigação começou com uma prova de conceito independente em Python, utilizando MediaPipe Hand Landmarker, OpenCV, landmarks das mãos e medidas geométricas normalizadas. Essa PoC orientou a investigação técnica, mas não era integrada à plataforma.

Na release atual, o laboratório do PWA usa MediaPipe no navegador para detectar e visualizar pontos de referência das mãos localmente. O processamento da câmera ocorre no navegador e não envia vídeo para um backend de reconhecimento.

O experimento não realiza reconhecimento completo de sinais, tradução automática de Libras, avaliação de fluência ou validação linguística. Uma eventual funcionalidade educacional baseada nesse recurso depende de validações técnicas, pedagógicas e linguísticas.

## 10. Princípios do produto

O desenvolvimento do Sinaliza deverá respeitar os seguintes princípios:

### Acessibilidade

A experiência deve considerar diferentes necessidades de aprendizagem e priorizar uma interface clara, compreensível e acessível. A experiência educacional não deve depender de acesso à câmera.

### Respeito linguístico e cultural

Libras é uma língua, não apenas um conjunto de gestos. O conteúdo deverá respeitar sua estrutura linguística e sua dimensão cultural.

### Tecnologia como apoio

Recursos tecnológicos devem complementar a aprendizagem, sem substituir professores, pessoas surdas ou experiências reais de comunicação.

### Transparência

O projeto deve comunicar claramente o que está implementado, o que está em desenvolvimento, o que está em validação e o que ainda é experimental.

### Aprendizagem progressiva

Os conteúdos e atividades devem acompanhar a evolução do estudante, evitando exigir conhecimentos que ainda não foram apresentados.

### Governança editorial

Conteúdos pedagógicos e culturais devem preservar rastreabilidade, direitos de uso, revisão e validação antes da publicação oficial correspondente.

## 11. Roadmap do produto

Etapas já realizadas nesta release:

1. **Apresentação do projeto:** identidade visual e publicação da landing cinematográfica.
2. **Estrutura de aprendizagem:** implementação da organização de trilhas, módulos e lições.
3. **Plataforma instalável:** publicação do PWA com autenticação, modo visitante e fallback offline.
4. **Demonstração e laboratórios:** disponibilização da experiência guiada demonstrativa, ferramentas de revisão e laboratório experimental de mãos.
5. **Biblioteca Cultural:** publicação controlada dos dois primeiros registros documentais.
6. **Persistência:** implementação da base inicial de autenticação, perfis e completions no Supabase.

Evoluções futuras, sem prazo prometido:

1. Validação e publicação gradual dos conteúdos pedagógicos oficiais.
2. Ampliação do alfabeto manual e do vocabulário básico.
3. Evolução responsável da prática com visão computacional.
4. Expansão da Biblioteca Cultural com governança editorial.
5. Evolução do acompanhamento de progresso e da gamificação.
6. Aprimoramento de acessibilidade, experiência mobile e suporte offline.

## 12. Indicadores de sucesso

A evolução do produto poderá ser acompanhada por indicadores como:

- Conclusão de lições e atividades.
- Retenção e continuidade dos estudantes.
- Evolução do desempenho nos exercícios.
- Facilidade de navegação e compreensão dos conteúdos.
- Qualidade e confiabilidade dos recursos experimentais de feedback.

Os indicadores deverão ser definidos e medidos quando as funcionalidades correspondentes estiverem publicadas. Não existem resultados quantitativos validados de aprendizagem neste estágio.

## 13. Considerações finais

O Sinaliza busca utilizar tecnologia para ampliar as oportunidades de aprendizagem de Libras, combinando educação, prática e experimentação.

Seu desenvolvimento deve manter o foco na qualidade pedagógica, na acessibilidade, no respeito à comunidade surda e na transparência sobre as capacidades reais da plataforma.

**Sinaliza — tecnologia como ferramenta para aproximar pessoas e ampliar o acesso à aprendizagem de Libras.**
