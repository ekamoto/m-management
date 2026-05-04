# API Patterns

## Organização

Todas chamadas de API devem ficar em:

services/<feature>.service.ts

## Estrutura de serviço

- Cada método representa um endpoint
- Métodos devem ser assíncronos
- Sempre tratar erro

## Exemplo

```ts
export const getUsers = async () => {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Erro ao buscar usuários");
  }

  return response.json();
};