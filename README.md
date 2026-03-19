# Retail App

Aplicativo React Native com Expo para gestao de lojas fisicas e controle de produtos por filial.

O projeto foi desenvolvido como resposta a um desafio tecnico com foco em:

- cadastro e listagem de lojas
- cadastro e listagem de produtos vinculados a cada loja
- arquitetura clara e escalavel
- interface mobile bem organizada
- simulacao de back-end sem dependencia de API real

## Visao Geral

O app centraliza a operacao de cadastro de filiais e seus produtos, substituindo um controle manual em planilhas por uma experiencia mobile unica.

Principais fluxos:

- listar lojas com nome, endereco e quantidade de produtos
- criar, editar e excluir lojas
- abrir uma loja especifica e gerenciar seus produtos
- criar, editar e excluir produtos
- buscar lojas e produtos
- visualizar uma tela consolidada de estoque

## Requisitos Atendidos

### Requisitos obrigatorios

- Expo SDK 54+
- React 19
- React Native 0.81+
- TypeScript
- Expo Router
- Gluestack UI
- Zustand
- MirageJS
- endpoints simulados para `/stores` e `/products`

### Funcionalidades entregues

- listagem de lojas
- cadastro de loja
- edicao de loja
- exclusao de loja
- listagem de produtos por loja
- cadastro de produto
- edicao de produto
- exclusao de produto

### Extras implementados

- busca de lojas
- busca de produtos
- filtro por categoria na tela da loja
- tela consolidada de estoque
- componentes reutilizaveis
- hooks customizados
- feedback visual com toast
- loading em operacoes e formularios
- estados vazios

## Stack e Versoes

### Runtime principal

- Node.js `22.11.0`
- npm `10.9.0`

### Front-end

- Expo `~54.0.33`
- React `19.1.0`
- React Native `0.81.5`
- React DOM `19.1.0`
- TypeScript `~5.9.2`

### Navegacao

- Expo Router `~6.0.23`
- React Navigation Native `^7.1.8`
- Bottom Tabs `^7.4.0`

### UI e experiencia

- Gluestack UI `^1.1.73`
- Gluestack Config `^1.1.20`
- Gluestack Style `^1.0.57`
- Expo Vector Icons `^15.0.3`

### Estado e dados

- Zustand `^5.0.12`
- MirageJS `^0.1.48`

### Dependencias de suporte

- React Native Reanimated `~4.1.1`
- React Native Gesture Handler `~2.28.0`
- React Native Safe Area Context `~5.6.0`
- React Native Screens `~4.16.0`
- React Native SVG `15.12.1`
- React Native Web `~0.21.0`

### Qualidade de codigo

- ESLint `^9.25.0`
- ESLint Config Expo `~10.0.0`

## Arquitetura

O projeto foi organizado em camadas simples para facilitar manutencao, leitura e evolucao futura.

Fluxo principal:

`UI -> store (Zustand) -> repositories -> mock server (MirageJS)`

### Camadas

- `app/`
  Rotas e telas da aplicacao com Expo Router.

- `src/components/`
  Componentes reutilizaveis de interface, como cards, modais, shell de tela e campo de busca.

- `src/hooks/`
  Hooks de bootstrap e calculo de metricas.

- `src/lib/mirage/`
  Mock server e dados seed do projeto.

- `src/lib/repositories/`
  Camada de acesso a dados, desacoplando a store da origem dos dados.

- `src/store/`
  Estado global com lojas, produtos, loading e acoes assicronas.

- `src/types/`
  Tipagem das entidades e contratos de entrada.

## Estrutura de Pastas

```text
app/
  _layout.tsx
  (tabs)/
    _layout.tsx
    index.tsx
    inventory.tsx
  stores/
    [storeId].tsx

src/
  components/
    confirm-delete-modal.tsx
    product-card.tsx
    product-form-modal.tsx
    screen-shell.tsx
    search-input.tsx
    stat-card.tsx
    store-card.tsx
    store-form-modal.tsx
  hooks/
    use-retail-bootstrap.ts
    use-store-metrics.ts
  lib/
    mirage/
      server.ts
    repositories/
      products-repository.ts
      stores-repository.ts
  store/
    use-retail-store.ts
  types/
    entities.ts
```

## Telas do App

### 1. Tela de lojas

Arquivo:

- `app/(tabs)/index.tsx`

Responsabilidades:

- listar lojas
- buscar por nome ou endereco
- abrir modal para criar/editar loja
- excluir loja com modal de confirmacao
- navegar para o detalhe da loja
- exibir KPIs resumidos

### 2. Tela de produtos da loja

Arquivo:

- `app/stores/[storeId].tsx`

Responsabilidades:

- listar produtos da loja selecionada
- buscar produtos
- filtrar por categoria
- criar/editar produto
- excluir produto com modal de confirmacao
- exibir resumo do mix da loja

### 3. Tela de estoque consolidado

Arquivo:

- `app/(tabs)/inventory.tsx`

Responsabilidades:

- consolidar todos os produtos cadastrados
- buscar por produto, categoria ou loja
- mostrar indicadores de estoque
- excluir produto com modal de confirmacao

## Componentes Reutilizaveis

Os principais componentes reutilizaveis do projeto sao:

- `screen-shell.tsx`
  Estrutura visual padrao das telas.

- `store-card.tsx`
  Card de exibicao de loja.

- `product-card.tsx`
  Card de exibicao de produto.

- `store-form-modal.tsx`
  Modal de criacao e edicao de lojas.

- `product-form-modal.tsx`
  Modal de criacao e edicao de produtos.

- `confirm-delete-modal.tsx`
  Modal padronizado para confirmacao de exclusao.

- `search-input.tsx`
  Campo de busca com icone e limpeza rapida.

- `stat-card.tsx`
  Cartoes de indicadores/KPIs.

## Estado Global com Zustand

Arquivo principal:

- `src/store/use-retail-store.ts`

Responsabilidades da store:

- armazenar listas de lojas e produtos
- controlar loading global
- controlar mensagens de erro
- inicializar os dados na abertura do app
- executar operacoes de create, update e delete

Estado principal:

- `stores`
- `products`
- `isBootstrapped`
- `isLoading`
- `error`

Acoes principais:

- `initialize`
- `refresh`
- `createStore`
- `updateStore`
- `deleteStore`
- `createProduct`
- `updateProduct`
- `deleteProduct`

## Mock de Back-end com MirageJS

Arquivo principal:

- `src/lib/mirage/server.ts`

O mock server sobe automaticamente na inicializacao da aplicacao.

### Endpoints simulados

- `GET /stores`
- `POST /stores`
- `PUT /stores/:id`
- `DELETE /stores/:id`
- `GET /products`
- `GET /products/:storeId`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

### Seeds iniciais

O app ja inicia com dados de exemplo para facilitar a avaliacao:

- 3 lojas
- 5 produtos distribuidos entre as lojas

## Tipagem de Dominio

Arquivo:

- `src/types/entities.ts`

Tipos principais:

- `Store`
- `Product`
- `StoreSummary`
- `ProductWithStore`
- `StoreInput`
- `ProductInput`

Essa separacao ajuda a manter:

- contrato de dados claro
- menos duplicacao
- mais previsibilidade entre tela, store e mock

## Decisoes Tecnicas

### Por que Expo?

- setup rapido
- foco em produtividade
- suporte a Android, iOS e Web
- ideal para desafio tecnico com prazo curto

### Por que Expo Router?

- rotas baseadas em arquivos
- organizacao simples e escalavel
- boa integracao com a stack Expo

### Por que Zustand?

- menos boilerplate que Redux
- leitura simples
- bom para apps pequenos e medios
- facil de explicar em entrevista

### Por que MirageJS?

- permite simular back-end real sem depender de API externa
- acelera desenvolvimento do CRUD
- ajuda a mostrar separacao de responsabilidades

### Por que Gluestack UI?

- entrega componentes base consistentes
- acelera implementacao visual
- melhora padronizacao de formularios, cards e modais

## Instalacao

Clone o repositorio e instale as dependencias:

```bash
npm install
```

## Execucao

Para iniciar o projeto:

```bash
npx expo start
```

Atalhos uteis no terminal do Expo:

- `a` abre no Android
- `i` abre no iOS
- `w` abre no navegador

Se o Metro estiver com cache antigo, rode:

```bash
npx expo start --clear
```

## Scripts Disponiveis

```bash
npm run start
npm run android
npm run ios
npm run web
npm run lint
```

## Validacao

Durante o desenvolvimento, o projeto foi validado com:

```bash
npx tsc --noEmit
npm run lint
```

## Como o App Inicializa

O bootstrap inicial acontece a partir de:

- `app/_layout.tsx`
- `src/hooks/use-retail-bootstrap.ts`

Na inicializacao:

1. o provider do Gluestack UI e montado
2. o tema do React Navigation e aplicado
3. o hook de bootstrap chama `initialize`
4. a store carrega lojas e produtos
5. as telas passam a consumir o estado global

## UX e Estados da Aplicacao

O projeto contempla estados importantes de produto:

- loading inicial
- spinner em acoes de salvar/excluir
- toast de sucesso
- empty state
- confirmacao de exclusao
- busca com feedback imediato

## Pontos de Evolucao

Melhorias futuras que fariam sentido:

- persistencia offline com AsyncStorage
- testes unitarios e de componentes
- edicao de produtos tambem na tela de estoque geral
- toasts com estilo ainda mais refinado
- suporte a API real mantendo a mesma camada de repositories
- internacionalizacao

## Observacoes

- o projeto nao depende de um back-end separado para rodar
- o mock server e iniciado automaticamente
- o foco foi entregar um CRUD funcional com arquitetura clara e boa usabilidade

## Autor

Desenvolvido por Felipe como entrega de desafio tecnico em React Native com Expo.
