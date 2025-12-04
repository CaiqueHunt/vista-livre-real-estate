# 📘 Vista Livre - Documentação Técnica do Frontend

## 1. Visão Geral da Arquitetura

Este projeto é uma Single Page Application (SPA) construída com **React 18**, **TypeScript** e **Tailwind CSS**. A aplicação foi projetada para ser responsiva, performática e fácil de manter, utilizando uma estrutura de componentes atômicos e mock data centralizado.

### Stack Tecnológico
- **Core:** React 18, ReactDOM
- **Linguagem:** TypeScript (Tipagem estrita para Props e Dados)
- **Estilização:** Tailwind CSS (Utility-first framework)
- **Roteamento:** React Router DOM (v6, utilizando `HashRouter`)
- **Ícones:** Lucide React

---

## 2. Estrutura de Diretórios

```
/
├── components/       # Componentes reutilizáveis (UI Kit)
│   ├── FilterBar.tsx     # Barra de filtros com scroll horizontal
│   ├── Footer.tsx        # Rodapé global
│   ├── Navbar.tsx        # Navbar transparente para a Home
│   ├── PropertyCard.tsx  # Card de imóvel (usado em listas e grids)
│   ├── SearchBar.tsx     # Barra de busca principal
│   └── SearchHeader.tsx  # Header fixo branco (Busca/Detalhes)
├── pages/            # Componentes de Página (Views)
│   ├── Home.tsx          # Landing page
│   ├── Search.tsx        # Página de busca (Split View)
│   └── PropertyDetails.tsx # PDP (Página de Detalhes do Produto)
├── constants.ts      # Mock DB (Dados estáticos dos imóveis)
├── types.ts          # Definições de Interfaces TypeScript
├── App.tsx           # Configuração de Rotas
└── main.tsx          # Ponto de entrada
```

---

## 3. Sistema de Roteamento (`App.tsx`)

Utilizamos o `HashRouter` ao invés do `BrowserRouter`.
**Por que?** Isso garante que a navegação funcione perfeitamente em ambientes de hospedagem estática ou previews (como este ambiente), onde não temos controle total sobre o redirecionamento do servidor para o `index.html`.

**Rotas Definidas:**
- `/` -> **Home**: Página inicial com Hero image.
- `/buscar` -> **Search**: Interface complexa de mapa + lista.
- `/imovel/:id` -> **PropertyDetails**: Detalhes dinâmicos (atualmente mockados).

---

## 4. Detalhamento das Páginas e Implementação

### 🏠 A. Página Home (`pages/Home.tsx`)

**Conceito:** Uma landing page imersiva com foco na busca.

1.  **Hero Section:**
    - Utiliza `relative h-[650px]` para definir a altura.
    - A imagem de fundo tem um overlay gradiente (`bg-gradient-to-b`) para garantir que o texto branco seja legível sobre qualquer imagem.
2.  **Navbar Transparente:**
    - O componente `Navbar` é `absolute top-0` para flutuar sobre a imagem.
3.  **Seções:**
    - "Destaques": Um grid responsivo (`grid-cols-1` a `grid-cols-4`) que renderiza `PropertyCard`.

### 🔍 B. Página de Busca (`pages/Search.tsx`)

**Conceito:** Layout "Split View" (Dividido), similar ao Airbnb ou Google Maps.

**Técnica de Layout (Crucial para manutenção):**
- O container principal tem `h-screen` (altura da tela) e `overflow-hidden`. Isso impede que a página inteira role.
- **Coluna Esquerda (Lista):** Tem `w-[55%]` e `overflow-y-auto`. *Apenas esta área rola verticalmente*.
- **Coluna Direita (Mapa):** Tem `w-[45%]`, é estática e contém a imagem do mapa.
- **Responsividade:** Em mobile (`md:` ou menor), a coluna do mapa some (`hidden lg:block`), e a lista ocupa 100%.

**Manipulação:**
- Para alterar a proporção mapa/lista, edite as classes de largura `lg:w-[55%]` no container da esquerda.

### 🏢 C. Página de Detalhes (`pages/PropertyDetails.tsx`)

**Conceito:** Página rica em informações com Sidebar fixo (Sticky).

1.  **Grid de Fotos (Mosaico):**
    - Utilizamos CSS Grid para criar o layout de 1 foto grande e 4 pequenas.
    - **Código:** `grid-cols-4 grid-rows-2`.
    - A foto principal recebe `col-span-2 row-span-2`.
2.  **Sticky Sidebar (Card de Preço):**
    - A coluna da direita usa `sticky top-24`. Isso faz com que o card de preço acompanhe o usuário enquanto ele lê a descrição, mas pare ao chegar no rodapé.
3.  **Seções de Conteúdo:**
    - As seções (Sobre, Comodidades, Bairro) são `divs` empilhadas com margem inferior (`mb-10`).

---

## 5. Como Manipular e Editar

### Alterando Cores e Tema
As cores são definidas no `tailwind.config` dentro do `index.html`.
- **Cor Primária:** `brand-900` (#0f2e46) - Azul escuro profundo.
- **Cor de Ação:** `brand-700` (#1d4ed8) - Azul vibrante para botões.

Para mudar a cor da marca, altere o Hex Code no `tailwind.config`.

### Adicionando Novos Imóveis
Não há backend real. Os dados vivem em `constants.ts`.

1. Abra `constants.ts`.
2. Adicione um novo objeto ao array `SEARCH_PROPERTIES`.
3. **Importante:** Siga a interface `Property` definida em `types.ts`.

```typescript
// Exemplo de adição
{
  id: 'novo-id-7',
  title: 'Novo Apartamento Incrível',
  price: 500000,
  // ... outros campos obrigatórios
}
```

### Navegação entre Páginas
- Use o hook `useNavigate` do `react-router-dom` para navegação imperativa (dentro de funções):
  ```typescript
  const navigate = useNavigate();
  navigate('/buscar');
  ```
- Use o componente `<Link to="...">` para links declarativos (menus).

---

## 6. Dicas Avançadas de CSS (Tailwind) Utilizadas

- **`aspect-[16/10]`**: Usado no `PropertyCard` para garantir que todas as imagens dos imóveis tenham a mesma proporção, independente do tamanho original.
- **`line-clamp-2`**: Corta o texto do título do imóvel após 2 linhas e adiciona "...", garantindo que os cards fiquem alinhados.
- **`backdrop-blur-sm`**: Usado nos botões sobre imagens (como o botão "Ver fotos" ou o Play de vídeo) para dar o efeito de vidro fosco.
- **`group` e `group-hover`**: Usado nos Cards. Quando você passa o mouse no *card* (pai), a *imagem* (filho) dá zoom (`scale-105`).

## 7. Próximos Passos (Sugestões)

Para levar este projeto para produção, recomenda-se:
1.  **Backend:** Substituir `constants.ts` por chamadas de API (ex: Supabase ou Firebase).
2.  **Mapas Reais:** Substituir a imagem estática do mapa na página de busca pela API do Google Maps ou Mapbox.
3.  **Formulários:** Implementar React Hook Form para os formulários de contato e busca.
