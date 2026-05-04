# Coding Standards

## Geral

- Código deve ser legível e autoexplicativo
- Evitar comentários desnecessários
- Nomes devem ser descritivos

## React

- Usar apenas functional components
- Usar hooks (useState, useEffect, etc.)
- Evitar lógica complexa dentro do JSX

## Boas práticas

- Early return ao invés de múltiplos ifs aninhados
- Desestruturar props
- Evitar funções inline grandes

## Tipagem

- Sempre tipar props
- Nunca usar `any` sem justificativa

## Funções

- Funções devem ter uma única responsabilidade
- Máximo recomendado: 30-40 linhas

## Estado

- Evitar estados desnecessários
- Derivar estado sempre que possível

## Formatação

- Seguir ESLint + Prettier
- Não formatar manualmente contra as regras