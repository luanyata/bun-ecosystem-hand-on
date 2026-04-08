# 02. Bun Real-Time — Implementando WebSocket com Bun.js 🚀

Este projeto demonstra como implementar um **Chat Multiusuário** em tempo real utilizando a API nativa de **WebSockets** do Bun.

## 🚀 Como Rodar

1. Certifique-se de ter o [Bun](https://bun.sh) instalado.
2. Instale as dependências:
   ```bash
   bun install
   ```

### Executando o Servidor de Chat

```bash
bun websocket.ts
```

### Testando o Chat Multiusuário

1. Abra o navegador em `http://localhost:3000`.
2. Abra **uma segunda aba ou janela** no mesmo endereço.
3. Digite uma mensagem em uma das abas.
4. Veja a mensagem aparecer instantaneamente em ambas as telas! 🎉

## 📝 O que foi explorado

- **`server.upgrade()`**: Como converter uma requisição HTTP comum em uma conexão WebSocket persistente.
- **Pub/Sub Nativo**: Uso de `ws.subscribe("chat")` e `ws.publish("chat", message)` para broadcasting eficiente sem bibliotecas externas.
- **Estado do WebSocket**: Armazenamento de dados do usuário (como nomes gerados aleatoriamente) diretamente no objeto `ws`.
- **Serviço de Arquivos Estáticos**: Como o `Bun.serve` pode servir HTML e gerenciar WebSockets no mesmo servidor.

---

[Leia a Parte 1 no Medium](https://medium.com/@yatadev/bun-real-time-parte-1-websocket-vs-server-sent-events-439d904dadff)
