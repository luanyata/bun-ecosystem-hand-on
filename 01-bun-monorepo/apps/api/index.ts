import { CreateUserSchema, UpdateUserSchema, User } from "@01-bun-monorepo/shared";

const users: User[] = [];

console.log("Starting server on port 3000...");

Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    const method = req.method;

    // CORS headers
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/users") {
      if (method === "GET") {
        return Response.json(users, { headers: corsHeaders });
      }

      if (method === "POST") {
        try {
          const body = await req.json();
          const parsed = CreateUserSchema.parse(body);
          const newUser: User = { ...parsed, id: crypto.randomUUID() };
          users.push(newUser);
          return Response.json(newUser, { status: 201, headers: corsHeaders });
        } catch (e: any) {
          return Response.json({ error: e.errors || e.message }, { status: 400, headers: corsHeaders });
        }
      }
    }

    if (url.pathname.startsWith("/users/")) {
      const id = url.pathname.split("/")[2];
      const userIndex = users.findIndex(u => u.id === id);

      if (method === "GET") {
        if (userIndex === -1) return new Response("Not found", { status: 404, headers: corsHeaders });
        return Response.json(users[userIndex], { headers: corsHeaders });
      }

      if (method === "PUT") {
        if (userIndex === -1) return new Response("Not found", { status: 404, headers: corsHeaders });
        try {
          const body = await req.json();
          const parsed = UpdateUserSchema.parse(body);
          users[userIndex] = { ...users[userIndex], ...parsed };
          return Response.json(users[userIndex], { headers: corsHeaders });
        } catch (e: any) {
          return Response.json({ error: e.errors || e.message }, { status: 400, headers: corsHeaders });
        }
      }

      if (method === "DELETE") {
        if (userIndex === -1) return new Response("Not found", { status: 404, headers: corsHeaders });
        users.splice(userIndex, 1);
        return new Response("Deleted", { status: 204, headers: corsHeaders });
      }
    }

    return new Response("Not found", { status: 404, headers: corsHeaders });
  }
});
