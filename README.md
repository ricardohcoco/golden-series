# 🎬 Golden Series

Aplicação web desenvolvida em **React + TypeScript** para gerenciamento e exploração de séries.

O projeto permite visualizar séries, acessar seus detalhes, cadastrar novas séries, pesquisar títulos e adicionar séries aos favoritos.

## 🚀 Funcionalidades

* 🏠 Visualização das séries cadastradas
* 🔎 Pesquisa de séries
* 📄 Página de detalhes de cada série
* ⭐ Avaliação das séries
* ❤️ Sistema de favoritos
* 📑 Página exclusiva para séries favoritas
* 🔍 Pesquisa dentro dos favoritos
* ➕ Cadastro de novas séries
* 🗑️ Exclusão de séries
* ❌ Página personalizada para rotas inexistentes
* 📱 Layout responsivo

## 🛠️ Tecnologias utilizadas

* **React**
* **TypeScript**
* **Vite**
* **React Router**
* **Context API**
* **CSS Modules**
* **React Icons**
* **React Markdown**

## 📚 Conceitos praticados

O projeto foi desenvolvido como uma aplicação de consolidação dos conhecimentos de React e TypeScript.

### React

* Componentização
* Props
* State
* Eventos
* Renderização condicional
* Listas e `map()`
* Hooks
* Componentes reutilizáveis

### TypeScript

* Tipagem de props
* `type`
* Tipagem de funções
* Tipagem de estados
* Tipagem de objetos e arrays
* `ReactNode`
* Tipagem de Context API

### React Router

O projeto utiliza rotas para separar as diferentes páginas da aplicação.

Exemplos de páginas:

* Home
* Favoritos
* Detalhes da série
* Cadastro de série
* Página 404

### Context API

A aplicação utiliza **Context API** para compartilhar o estado das séries favoritas entre diferentes componentes.

A estrutura utilizada é:

```text
FavoritesContext
       ↓
FavoritesProvider
       ↓
useFavoriteContext
       ↓
Componentes
```

O contexto disponibiliza:

* lista de séries favoritas
* função para adicionar/remover favoritos

Isso permite que o `SerieCard` e a página de favoritos trabalhem com o mesmo estado.

### CSS Modules

Os estilos são organizados por componente/página através de CSS Modules, evitando conflitos entre classes.

## 📁 Estrutura do projeto

```text
src/
├── assets/
├── components/
│   ├── Header/
│   ├── SerieCard/
│   ├── SearchBar/
│   ├── StarsRating/
│   └── Title/
│
├── context/
│   ├── FavoritesContext.tsx
│   ├── FavoritesProvider.tsx
│   └── useFavoriteContext.tsx
│
├── pages/
│   ├── Home/
│   ├── Favorites/
│   ├── SerieDetails/
│   ├── Register/
│   └── NotFound/
│
├── types/
│   └── types.ts
│
├── data/
│   └── seriesData.ts
│
├── App.tsx
└── main.tsx
```

## ❤️ Sistema de favoritos

O usuário pode favoritar uma série diretamente pelo `SerieCard`.

O botão utiliza dois estados visuais:

```text
♡ Série não favoritada

♥ Série favoritada
```

O estado é controlado pelo `FavoritesContext`.

A aplicação verifica se a série está na lista de favoritos através do seu `id`.

```tsx
const isFavorite = favorites.some(
    (favorite) => favorite.id === serie.id
);
```

Ao clicar no botão:

```tsx
toggleFavorite(serie);
```

A série é adicionada ou removida dos favoritos.

## 🔎 Pesquisa

A aplicação possui busca por nome de série.

Na página de favoritos, a pesquisa é realizada somente sobre as séries favoritas:

```tsx
const filteredFavorites = favorites.filter((serie) =>
    serie.name.toLowerCase().includes(search.toLowerCase())
);
```

Dessa forma, uma série que não foi favoritada nunca aparecerá nos resultados da página de favoritos.

## ➕ Cadastro de séries

O formulário permite cadastrar novas séries.

Antes do cadastro, o sistema verifica se já existe uma série com o mesmo nome, ignorando diferenças de maiúsculas, minúsculas e espaços extras.

Exemplo:

```text
Breaking Bad
breaking bad
  BREAKING BAD
```

São considerados o mesmo título.

## 🧩 Componentização

A aplicação foi dividida em componentes reutilizáveis para facilitar a manutenção e organização do código.

Entre eles:

* `SerieCard`
* `SearchBar`
* `StarsRating`
* `Title`
* `Header`

O `SerieCard`, por exemplo, recebe uma série através de props e pode ser reutilizado tanto na Home quanto na página de favoritos.

## ▶️ Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/ricardohcoco/golden-series.git
```

Entre na pasta:

```bash
cd golden-series
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O Vite disponibilizará a aplicação no endereço indicado pelo terminal.

## 🎯 Objetivo do projeto

O **Golden Series** foi desenvolvido como um projeto de consolidação dos estudos de **React e TypeScript**.

O principal objetivo foi praticar a construção de uma aplicação React completa, trabalhando conceitos como:

* organização de componentes
* tipagem com TypeScript
* gerenciamento de estado
* Context API
* React Router
* formulários
* filtros e pesquisa
* renderização condicional
* CSS Modules
* reutilização de componentes

## 👨‍💻 Autor

**Ricardo Coco**

GitHub: https://github.com/ricardohcoco

---

⭐ Se este projeto foi útil para você, considere deixar uma estrela no repositório!
