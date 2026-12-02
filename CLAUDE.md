# Injustice-Website

Guia dedicado a **Injustice: Gods Among Us Mobile**, organizado de forma modular por páginas, estilos, scripts e dados de referência.

## Estrutura de Diretórios

```
├─ index.html                  ← Página inicial (fundo + botão Characters 316×130)
├─ pages/
│  └─ characters.html          ← Catálogo de personagens e modal de detalhes
├─ assets/
│  ├─ css/
│  │  ├─ base.css              ← Variáveis CSS, tipografia e reset global
│  │  ├─ home.css              ← Estilos da página inicial
│  │  ├─ characters.css        ← Estilos da grade e modal de personagens
│  │  └─ input.css             ← Entrada opcional do Tailwind CSS
│  ├─ js/
│  │  ├─ characters-data.js    ← Dados estruturados dos personagens extraídos da wiki
│  │  └─ characters.js         ← Renderização dos cards e controle do modal
│  └─ img/
│     ├─ bg/                   ← Imagens de fundo (fotoindex.jpg)
│     ├─ ui/                   ← Elementos de interface (characters-tab.webp)
│     └─ characters/           ← Cartas dos personagens (.webp)
└─ dados/                      ← Arquivos brutos de referência (HTML da Wiki e artes originais)
   ├─ assets/
   └─ characters/
```

## Convenções Visuais Atuais

- **Home (`index.html`)**: Exibe o plano de fundo principal e apenas o botão original `characters-tab.webp` no tamanho exato `316×130`, sem textos ou seções extras.
- **Personagens (`pages/characters.html`)**:
  - Cards usam as artes originais dos personagens como `background-image` (`108×172`), **sem nível** e **sem elite**.
  - Ao passar o mouse (`:hover`), exibe **somente o nome** do personagem.
  - Ao clicar no card, abre o modal com os dados completos da wiki (Resumo, Status Base, Desbloqueio, Passivo, Habilidades, Ataques Básicos, Builds de Gear, Interações, Support Cards e Curiosidades).