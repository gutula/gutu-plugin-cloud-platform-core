/** cloud-platform-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const cloudPlatformCoreRoutes = new Hono();
cloudPlatformCoreRoutes.use("*", requireAuth);

cloudPlatformCoreRoutes.get("/", (c) => c.json({
  plugin: "cloud-platform-core",
  status: "scaffold",
  resources: ["cloud.projects","cloud.environments","cloud.deployments","cloud.builds","cloud.runtime-services","cloud.domains","cloud.secrets","cloud.api-keys","cloud.quotas","cloud.log-streams","cloud.metrics","cloud.incidents"],
}));
