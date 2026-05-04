# Testing Rules

## Obrigatório

- Toda feature deve ter testes
- Criar testes para:
  - components
  - hooks
  - services

## Ferramentas

- Vitest
- React Testing Library

## Regras

- Testar comportamento, não implementação
- Evitar testar detalhes internos
- Testes devem ser simples e legíveis

## Componentes

- Testar renderização
- Testar interação do usuário

## Hooks

- Testar estado inicial
- Testar mudanças de estado

## Services

- Mockar chamadas de API
- Testar sucesso e erro

## Cobertura

- Priorizar lógica crítica
- Não buscar 100% cobertura artificial

## Nome dos testes

- Deve descrever comportamento

Ex:
"deve exibir erro ao falhar login"