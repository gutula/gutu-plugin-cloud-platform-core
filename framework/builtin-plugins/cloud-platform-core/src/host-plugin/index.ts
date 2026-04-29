/** Host-plugin contribution for cloud-platform-core.
 *
 *  Projects, environments, deployments, secrets, quotas, domains, log streams.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { cloudPlatformCoreRoutes } from "./routes/cloud-platform-core";

export const hostPlugin: HostPlugin = {
  id: "cloud-platform-core",
  version: "1.0.0",
  manifest: {
    label: "Cloud Platform",
    description: "Projects, environments, deployments, secrets, quotas, domains, log streams.",
    icon: "Cloud",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","workflow-core","entitlements-core"],
  resources: [
      "cloud.projects",
      "cloud.environments",
      "cloud.deployments",
      "cloud.builds",
      "cloud.runtime-services",
      "cloud.domains",
      "cloud.secrets",
      "cloud.api-keys",
      "cloud.quotas",
      "cloud.log-streams",
      "cloud.metrics",
      "cloud.incidents"
  ],
  migrate,
  routes: [
    { mountPath: "/cloud-platform", router: cloudPlatformCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
