# Bun Ecosystem Hands-on 🚀

Este repositório contém os códigos e exemplos utilizados na minha série de artigos no **Medium** sobre o ecossistema do **Bun.js**. O objetivo é explorar as capacidades do Bun, desde o básico até arquiteturas avançadas, de forma prática e direta.

## 📚 Série de Artigos

Abaixo, você encontrará a lista de projetos e seus respectivos artigos:

### 01. Simplificando e Acelerando Monorepos com Bun e Workspaces
- **Pasta:** [`01-bun-monorepo`](./01-bun-monorepo)
- **Descrição:** Como configurar um monorepo do zero usando apenas o Bun. Exploramos Workspaces, compartilhamento de lógica com Zod, criação de APIs com `Bun.serve` e configurações de TypeScript.
- **Link do Artigo:** [Clique aqui para ler no Medium](https://github.com/luanyata/bun-ecosystem-hand-on)

### 02. Bun Real-Time — Parte 2: Implementando WebSocket com Bun.js
- **Pasta:** [`02-bun-realtime`](./02-bun-realtime)
- **Descrição:** Implementação de um chat multiusuário em tempo real utilizando as APIs nativas de WebSockets e o sistema de Pub/Sub do Bun.
- **Link do Artigo:** [Clique aqui para ler no Medium (Parte 2)](https://medium.com/@yatadev/bun-real-time-parte-2-implementando-websocket-com-bun-js-6713a19bb2fd)

### 03. Bun Real-Time — Parte 3: Implementando Server-Sent Events (SSE)
- **Pasta:** [`03-bun-realtime`](./03-bun-realtime)
- **Descrição:** Explorando o streaming unidirecional de dados do servidor para o cliente usando SSE, uma alternativa leve aos WebSockets para fluxos de dados contínuos.
- **Link do Artigo:** *Em breve*

---

## 🛠️ Como rodar os projetos

Cada projeto possui suas próprias instruções, mas de forma geral, você precisará do **Bun** instalado.

### Pré-requisitos
Certifique-se de ter o Bun instalado em sua máquina:
```bash
curl -fsSL https://bun.sh/install | bash
```

### Rodando o Projeto 01
1. Entre na pasta:
   ```bash
   cd 01-bun-monorepo
   ```
2. Instale as dependências:
   ```bash
   bun install
   ```
3. Rode em modo desenvolvimento:
   ```bash
   bun dev
   ```

### Rodando o Projeto 02
1. Entre na pasta:
   ```bash
   cd 02-bun-realtime
   ```
2. Instale as dependências:
   ```bash
   bun install
   ```
3. Rode o servidor de chat:
   ```bash
   bun websocket.ts
   ```
### Rodando o Projeto 03
1. Entre na pasta:
   ```bash
   cd 03-bun-realtime
   ```
2. Instale as dependências:
   ```bash
   bun install
   ```
3. Rode o servidor:
   ```bash
   bun index.ts
   ```

---

## 👨‍💻 Autor
Desenvolvido por **Luan Lima**. Acompanhe a série no Medium para mais conteúdos sobre o ecossistema JavaScript moderno.

---

## 📄 Licença
Este projeto está sob a licença MIT.