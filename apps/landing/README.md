# Sinaliza — Landing Page

Aplicação web responsável pela apresentação do projeto Sinaliza, uma plataforma de aprendizagem de Língua Brasileira de Sinais (Libras).

🌐 **[Acesse a versão publicada](https://sinaliza-eta.vercel.app/)**

## 🛠️ Tecnologias

- [Next.js](https://nextjs.org/) — framework React.
- [React](https://react.dev/) — biblioteca de interface.
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática.
- [Tailwind CSS](https://tailwindcss.com/) — estilização.
- [Three.js](https://threejs.org/) — experiências e elementos visuais 3D.

## 📋 Pré-requisitos

- Node.js
- npm

## 🚀 Executando localmente

A partir deste diretório (`apps/landing`), instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

A aplicação atualiza automaticamente conforme os arquivos são modificados.

## 🧰 Scripts disponíveis

| Comando         | Descrição                                   |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento.       |
| `npm run lint`  | Executa a análise estática do código.       |
| `npm run build` | Gera a versão otimizada para produção.      |
| `npm run start` | Inicia o servidor de produção após o build. |

## 📂 Estrutura

```text
landing/
├── public/
│   ├── brand/              # Assets oficiais da marca
│   ├── experience-v4/      # Imagens e modelo 3D da experiência ativa
│   └── videos/             # Vídeo histórico da prova de conceito
├── src/
│   └── app/
│       ├── components/     # Navbar ativa
│       └── experience-v4/  # Implementação cinematográfica atual
├── package.json
├── package-lock.json
└── README.md
```

## 🌐 Deploy

A aplicação está publicada na [Vercel](https://vercel.com/).

O projeto utiliza `apps/landing` como diretório raiz (_Root Directory_) da implantação.

A versão de produção é disponibilizada em:

**https://sinaliza-eta.vercel.app/**

## 📖 Documentação

Para conhecer a proposta, o estado atual e os próximos passos do projeto, consulte o [README principal](../../README.md).

---

Desenvolvido como parte do projeto **Sinaliza**.
