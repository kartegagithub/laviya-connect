import { executeTool } from "../mcp/result.js";
import { idempotentMutationAnnotations, toolResultOutputSchema } from "../mcp/toolMetadata.js";
import { updateTaskStatus, updateTaskStatusPayloadSchema } from "../orchestration/taskContent.js";
export function registerUpdateTaskStatusTool(deps) {
    deps.server.registerTool("laviya_update_task_status", {
        title: "Update Task Status",
        description: "Move a Laviya task to another status of its project, like changing the status in Laviya (e.g. Done or Rejected after testing, " +
            "Test - Verify, On Hold). It records no effort and starts no work session; for your own implementation work use " +
            "laviya_start_task_work / laviya_complete_task_work instead. An unknown status name fails with the project's status names. " +
            "A rejected status also needs rejectionReason and rejectionNote (a failed call lists the reasons). Moving to the current status changes nothing.",
        inputSchema: {
            payload: updateTaskStatusPayloadSchema
        },
        outputSchema: toolResultOutputSchema,
        annotations: idempotentMutationAnnotations
    }, async (input) => executeTool("laviya_update_task_status", deps.logger, async () => {
        const payload = updateTaskStatusPayloadSchema.parse(input.payload);
        return updateTaskStatus(deps.client, deps.logger, payload);
    }));
}
//# sourceMappingURL=updateTaskStatusTool.js.map