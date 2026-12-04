# Serralheria Atual — Site institucional e solicitação de orçamentos

Projeto web desenvolvido para a **Serralheria Atual**, empresa do segmento de serralheria localizada em São Paulo. A aplicação apresenta os serviços da empresa e oferece um caminho direto para que clientes interessados solicitem orçamentos.

## Visão geral

O site foi organizado como uma página institucional com navegação por seções:

- **Apresentação:** carrossel de imagens para destacar o trabalho da empresa.
- **Quem somos:** história e apresentação da Serralheria Atual.
- **Galeria de projetos:** exposição de produtos e serviços, como portões, estruturas de aço, escadas metálicas e mezaninos.
- **Solicitação de orçamento:** formulário com validação dos dados e seleção do item de interesse.
- **Contato:** informações de contato e mapa incorporado.

## Funcionalidades implementadas

- Navegação entre as seções da página.
- Carrossel de imagens na área inicial.
- Galeria com seleção do serviço de interesse.
- Preenchimento do interesse no fluxo de orçamento por parâmetro de URL.
- Validação de nome, e-mail, telefone e mensagem.
- Redirecionamento para o WhatsApp com uma mensagem preenchida a partir dos dados do formulário.
- Rota de API para registrar os contatos recebidos em um arquivo JSON no ambiente da aplicação.

> **Observação técnica:** o registro atual utiliza o arquivo local `data.json`. Em ambientes de hospedagem com sistema de arquivos efêmero ou serverless, essa persistência não deve ser considerada um banco de dados permanente. Para produção, é recomendável integrar um banco de dados ou serviço de armazenamento persistente.

## Tecnologias

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- React Slick e Slick Carousel
- React Icons
- Zod
- Node.js

## Estrutura principal

```text
src/
└── app/
    ├── _components/
    │   ├── navbar.tsx
    │   ├── hero.tsx
    │   ├── sobre.tsx
    │   ├── categorias.tsx
    │   ├── contato.tsx
    │   └── footer.tsx
    ├── api/
    │   └── contato/
    │       └── route.ts
    ├── layout.tsx
    └── page.tsx
public/
└── imagens utilizadas no site
```

## Executar localmente

### Pré-requisitos

- Node.js
- npm

### Instalação

```bash
git clone https://github.com/wagnerRam/serralheriaAtual.git
cd serralheriaAtual
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Outros comandos

```bash
npm run build
npm run start
```

## Objetivo do projeto

Este projeto demonstra a aplicação de desenvolvimento web na construção de uma presença digital para um negócio real, com foco em apresentação de serviços, experiência de navegação e geração de contatos comerciais.

## Repositório

Código-fonte: [github.com/wagnerRam/serralheriaAtual](https://github.com/wagnerRam/serralheriaAtual)
