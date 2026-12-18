import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { LaviyaApiClient } from "../client/laviyaApiClient.js";
import type { Logger } from "../utils/logger.js";
export interface UpdateTaskStatusToolDeps {
    server: McpServer;
    client: LaviyaApiClient;
    logger: Logger;
}
export declare function registerUpdateTaskStatusTool(deps: UpdateTaskStatusToolDeps): void;
//# sourceMappingURL=updateTaskStatusTool.d.ts.map