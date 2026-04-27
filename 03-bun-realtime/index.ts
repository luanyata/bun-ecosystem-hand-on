console.log("Servidor SSE rodando na porta 3000... 🚀");

Bun.serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);

    // Rota Principal: Serve o Dashboard
    if (url.pathname === "/") {
      return new Response(Bun.file("./index.html"), {
        headers: { "Content-Type": "text/html" },
      });
    }

    // Rota SSE: Fluxo de Eventos do Servidor
    if (url.pathname === "/events") {
      const stream = new ReadableStream({
        start(controller) {
          // Função para enviar dados no formato SSE
          const sendEvent = (data: object, event = "message") => {
            controller.enqueue(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
          };

          // Enviar métricas a cada 1 segundo
          const timer = setInterval(() => {
            const metrics = {
              cpu: (Math.random() * 100).toFixed(2),
              memory: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2),
              uptime: process.uptime().toFixed(0),
              time: new Date().toLocaleTimeString(),
            };

            try {
              sendEvent(metrics, "metrics");
            } catch (e) {
              clearInterval(timer);
              controller.close();
            }
          }, 1000);

          // Lidar com fechamento da conexão
          req.signal.addEventListener("abort", () => {
            clearInterval(timer);
            controller.close();
            console.log("🔌 Cliente desconectado do SSE");
          });
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
});