const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request: Request, env: any) {
    const url = new URL(request.url);

    // Health check: respond with "API is running" at root
    if (request.method === "GET" && url.pathname === "/") {
      return new Response("API is running", {
        headers: corsHeaders,
      });
    }

    // POST task (D1)
    if (request.method === "POST" && url.pathname === "/tasks") {
      const body: any = await request.json();
      if (!body.title) {
        return new Response("Title required", {
          status: 400,
          headers: corsHeaders,
        });
      }

      // Insert task into D1
      await env.tasks_db
        .prepare("INSERT INTO tasks (title, description, created_at) VALUES (?, ?, ?)")
        .bind(body.title, body.description || "", new Date().toISOString())
        .run();

      return new Response("Task created", {
        status: 201,
        headers: corsHeaders,
      });
    }

    // GET tasks (D1)
if (request.method === "GET" && url.pathname === "/tasks") {
  const { results } = await env.tasks_db
    .prepare("SELECT * FROM tasks ORDER BY id DESC")
    .all();

  return new Response(JSON.stringify(results), {
    headers: { "Content-Type": "application/json", ...corsHeaders }, // Ensure correct Content-Type
  });
}


    // SAVE theme (KV)
    if (request.method === "POST" && url.pathname === "/prefs/theme") {
      const body: any = await request.json(); // Parse theme body
      await env.USER_PREFS.put("theme", body.theme);

      return new Response("Theme saved", { headers: corsHeaders });
    }

    // GET theme (KV)
    if (request.method === "GET" && url.pathname === "/prefs/theme") {
      const theme = await env.USER_PREFS.get("theme");

      return new Response(JSON.stringify({ theme }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response("Not Found", { status: 404, headers: corsHeaders });
  },
};
