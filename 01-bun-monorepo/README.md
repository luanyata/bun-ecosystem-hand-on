# 01 - Simplificando e Acelerando Monorepos com Bun e Workspaces 📦

Este é o primeiro projeto da série **Bun Ecosystem Hands-on**. Aqui focamos na criação de uma estrutura de monorepo utilizando os recursos nativos do **Bun**.

## 🚀 O que foi construído?

- **Workspaces:** Configuração no `package.json` raiz para gerenciar múltiplos pacotes e aplicações.
- **Shared Package (`@01-bun-monorepo/shared`):** Um pacote de lógica compartilhada que utiliza **Zod** para definir schemas e tipos de dados (User, CreateUser, etc).
- **API App (`@01-bun-monorepo/api`):** Servidor HTTP construído com `Bun.serve` que consome as validações do pacote compartilhado.
- **TypeScript:** Configuração global com `tsconfig.json` para suporte total a tipos e resoluções de módulos do Bun.
- **Root Scripts:** Atalhos na raiz para rodar o projeto sem precisar trocar de diretório.

## 🛠️ Como usar

### Instalação
```bash
bun install
```

### Desenvolvimento
```bash
bun dev
```

### Estrutura
- `/apps`: Aplicações (API).
- `/packages`: Bibliotecas e utilitários compartilhados.

---
Voltar para a [raiz do repositório](../README.md).
