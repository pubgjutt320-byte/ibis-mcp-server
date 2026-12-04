import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "ibis-mcp-server",
    version: "1.0.0"
  });

  server.registerTool(
    "hello",
    {
      description: "Test the ibis MCP server",
      inputSchema: {
        name: z.string().optional()
      }
    },
    async ({ name }) => ({
      content: [{
        type: "text",
        text: `Hello ${name ?? "User"}! MCP Server is working.`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request: Request, env: unknown, ctx: unknown) {
    return handler(request, env, ctx);
  }
};
