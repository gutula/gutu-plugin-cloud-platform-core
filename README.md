# Cloud Platform

Projects, environments, deployments, secrets, quotas, domains, log streams.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `cloud.projects`
- `cloud.environments`
- `cloud.deployments`
- `cloud.builds`
- `cloud.runtime-services`
- `cloud.domains`
- `cloud.secrets`
- `cloud.api-keys`
- `cloud.quotas`
- `cloud.log-streams`
- `cloud.metrics`
- `cloud.incidents`

## Hard dependencies

- `auth-core`
- `workflow-core`
- `entitlements-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.
