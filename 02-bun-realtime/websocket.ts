console.log("Servidor de Chat WebSocket rodando na porta 3000... 🚀");

Bun.serve({
  port: 3000,
  fetch(req, server) {
    const url = new URL(req.url);

    // Serve o index.html na rota principal
    if (url.pathname === "/") {
      return new Response(Bun.file("./index.html"), {
        headers: { "Content-Type": "text/html" },
      });
    }

    // Tenta fazer o upgrade para WebSocket
    if (server.upgrade(req, { data: { name: "Usuário_" + Math.random().toString(36).substring(7) } })) {
      return;
    }

    return new Response("Upgrade failed", { status: 500 });
  },
  websocket: {
    open(ws) {
      // Inscreve o usuário no tópico "chat"
      ws.subscribe("chat");

      // Informa ao cliente qual é o nome atribuído a ele (apenas para este cliente)
      ws.send(JSON.stringify({
        type: "init",
        user: ws.data.name
      }));
      
      const welcomeMsg = JSON.stringify({
        type: "system",
        message: `${ws.data.name} entrou no chat!`,
        time: new Date().toLocaleTimeString()
      });
      
      // Avisa a todos que um novo usuário entrou
      ws.publish("chat", welcomeMsg);
      console.log(`✅ ${ws.data.name} conectado!`);
    },
    message(ws, message) {
      const msgData = JSON.stringify({
        type: "chat",
        user: ws.data.name,
        message: message,
        time: new Date().toLocaleTimeString()
      });

      // Envia a mensagem para TODOS os inscritos no tópico "chat" (inclusive quem enviou)
      ws.publish("chat", msgData);
      
      // Também enviamos de volta para o próprio remetente (opcional, dependendo da lógica do front)
      ws.send(msgData);
    },
    close(ws) {
      const leaveMsg = JSON.stringify({
        type: "system",
        message: `${ws.data.name} saiu do chat.`,
        time: new Date().toLocaleTimeString()
      });
      
      ws.publish("chat", leaveMsg);
      console.log(`❌ ${ws.data.name} desconectado.`);
    },
  },
});
