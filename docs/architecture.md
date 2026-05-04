# Architecture - React Project

## Estrutura por Feature

O projeto deve seguir o padrão feature-based:

src/
  features/
    <feature-name>/
      components/
      hooks/
      services/
      types/
      pages/

## Regras de organização

- Cada feature deve ser isolada
- Não compartilhar lógica diretamente entre features
- Código compartilhado deve ir para:

src/
  shared/
    components/
    hooks/
    utils/

## Componentes

- Componentes devem ser pequenos e reutilizáveis
- Evitar componentes com múltiplas responsabilidades

## Hooks

- Toda lógica de negócio deve ser movida para hooks
- Hooks devem começar com `use`

## Services

- Toda chamada de API deve estar em `services`
- Nunca chamar API diretamente no componente

## Tipagem

- Tipos devem ficar em `/types`
- Evitar uso de `any`

## Imports

- Preferir imports absolutos (configurar tsconfig)