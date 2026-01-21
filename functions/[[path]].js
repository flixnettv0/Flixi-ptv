export async function onRequest(context) {
    const { request, next, env } = context;

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, x-api-key",
        },
      });
    }

    try {
        const response = await next();
        
        // Add CORS headers to all responses
        const newResponse = new Response(response.body, response);
        newResponse.headers.set("Access-Control-Allow-Origin", "*");
        
        return newResponse;
    } catch (err) {
        return new Response(`Internal Error: ${err.message}`, { status: 500 });
    }
}