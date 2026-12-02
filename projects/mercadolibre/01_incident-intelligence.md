---
id: 'incident-intelligence'
displayName: 'Incident Intelligence & Guarded Recovery'
summary: 'Proposed, designed, implemented, and deployed an AI-assisted on-call system that correlates incident alerts with recent service telemetry, explains likely failure paths, and executes a small set of audited, reversible mitigation actions within strict infrastructure limits.'
role: 'Senior Software Engineer'
industry: 'E-commerce & Fintech'
tags:
  - 'Incident Response'
  - 'Agentic Workflows'
  - 'AI Operations'
  - 'Microservices'
  - 'Java'
  - 'Go'
  - 'Redis'
  - 'Observability'
  - 'Infrastructure Automation'
  - 'Guardrails'
  - 'Generative AI'
  - 'Large Language Models'
  - 'LLM Agents'
  - 'On-Call Engineering'
  - 'Production Reliability'
  - 'Distributed Tracing'
  - 'Telemetry'
  - 'Event-Driven Architecture'
  - 'Webhooks'
  - 'Opsgenie'
  - 'Horizontal Scaling'
  - 'Auto Scaling'
  - 'Policy Enforcement'
  - 'Audit Logging'
  - 'Circuit Breakers'
  - 'Idempotency'
  - 'Technical Leadership'
  - 'End-to-End Ownership'
  - 'Amazon Web Services (AWS)'
  - 'Google Cloud Platform (GCP)'
  - 'Cloud Infrastructure'
links: []
---

## The alert arrived before the explanation

Mercado Libre rotates on-call responsibility across engineers. That model works well when the person receiving an alert already knows the service that failed. It becomes much harder when a frontend engineer receives a backend incident from a distributed system with unfamiliar owners, dashboards, and operational language.

Frontend failures were comparatively rare and usually obvious because they affected the complete experience. Backend alerts were more frequent and more ambiguous: a latency increase could begin in one dependency, appear in another service, and reach the on-call engineer as a symptom rather than a diagnosis. The first minutes were often spent reconstructing context—what changed, which service degraded first, and who understood that part of the platform.

From June 3 through November 1, 2026, I owned this initiative end to end. I identified the opportunity, proposed the product, designed its architecture, implemented the system, and led its production deployment. The result was an incident-intelligence layer designed to shorten the investigation without pretending an AI agent should operate production without limits.

## Capture context before the incident

The system begins inside the services, not inside the language model. We designed small instrumentation libraries for Java and Go, the primary backend languages used by the platform. Each library wraps the signals that are useful during an incident:

- inbound and outbound request timing;
- dependency calls and relevant failure categories;
- deployment and version context;
- resource pressure and scaling state;
- correlation identifiers that connect one request path across services.

The wrappers normalize those signals and send them asynchronously to a dedicated incident-intelligence service. Product requests never wait for this pipeline. If the intelligence service is unavailable, application traffic continues and the library drops or buffers telemetry according to strict limits rather than becoming a new production dependency.

## A short memory, organized by service

The incident service keeps a rolling four-to-five-hour operational window in Redis. Data is partitioned by service and time, with expiration built into the storage model. The goal is not to replace the observability platform or create another long-term log archive. It is to preserve enough recent context to answer the question an alert immediately creates: **what changed before this started?**

Redis makes the hot investigation window fast to scan and naturally temporary. The service stores summaries and references rather than unrestricted payloads, excluding credentials, customer content, and unnecessary personal data before anything becomes available to the agent.

## From webhook to investigation

The platform listens for incident events through the existing alerting integration. When a webhook arrives, the workflow:

1. verifies and normalizes the incident event;
2. identifies the affected service and its direct dependencies;
3. retrieves the relevant telemetry window from Redis;
4. compares the incident period with the preceding baseline;
5. asks the agent to produce hypotheses grounded only in the supplied evidence;
6. maps the result to service ownership and approved operational playbooks.

![Incident Intelligence architecture showing service telemetry, Redis context, AI investigation, engineer guidance, and guarded scaling](assets/project-images/mercadolibre/incident-intelligence-architecture.png)

The agent does not receive unrestricted infrastructure access. It receives a narrow incident context, a catalog of explicitly available actions, and the policy that governs each action.

## Agentic, with a deliberately short reach

Some mitigations are repetitive, reversible, and time-sensitive. For example, a healthy service experiencing an unusual traffic peak may need additional instances before an engineer can complete the investigation. The workflow can propose or execute horizontal scaling only when all policy conditions are satisfied:

- the target service has opted into the action;
- current metrics match the approved playbook;
- the requested capacity remains below a service-specific ceiling;
- the action is idempotent, time-bounded, and fully audited;
- the platform can automatically return to its previous capacity.

The agent cannot delete infrastructure, modify databases, deploy code, change network policy, rotate credentials, or perform an action that lacks a registered playbook. Anything outside the allowlist becomes a recommendation requiring an engineer and the owning team.

This was the central architectural decision: automation should buy investigation time without gaining enough authority to turn an uncertain diagnosis into a larger incident.

## The handoff is three clear choices

The on-call engineer receives a concise incident brief rather than a transcript of the agent's reasoning. It contains the affected path, the evidence that changed, the likely owner, any mitigation already performed, and three next-step lanes:

1. **Mitigate now** — an approved reversible action is available, with its exact scope and rollback behavior.
2. **Investigate next** — the strongest evidence points to a service, dependency, dashboard, and runbook the engineer can inspect.
3. **Escalate safely** — confidence is insufficient or the required action exceeds policy, so the system identifies the team that should take over and packages the collected context for them.

Every conclusion links back to the telemetry that supports it. Low confidence is displayed as low confidence; the interface does not convert uncertainty into a confident narrative merely because an LLM can produce one.

## Designing the failure boundaries

We planned the rollout in stages: replay against historical incident shapes, shadow mode beside the existing on-call process, recommendation-only operation, and finally a limited set of guarded actions for opted-in services. Every stage preserves the original alert path, so the system can fail without preventing an engineer from receiving the incident.

The dashboard service, Redis window, model provider, and infrastructure adapter have separate timeouts and circuit breakers. Agent prompts and action results are versioned. Each investigation records the evidence requested, policy evaluated, action proposed, approval mode, execution result, and rollback status. That audit trail makes a production intervention reviewable after the urgency has passed.

## End-to-end ownership

I owned the initiative from the original proposal through production deployment. That included defining the problem, earning alignment around the approach, designing the Java and Go instrumentation boundary, implementing the dedicated service and short-lived context model, building the event-driven investigation workflow, integrating the AI layer, and constraining infrastructure actions through explicit policies.

I also owned the path to production: rollout stages, service onboarding, operational safeguards, observability, auditability, and the deployment itself. There was no handoff from an architecture phase to another implementation team; I remained responsible for the system as it moved from idea to working production capability.

The interesting part was not adding AI to an alert. It was deciding where AI was useful, where deterministic policy had to take control, and how to give an engineer a faster first move without removing the engineer from the incident. Full ownership meant being accountable for all three parts: the idea, the implementation, and the operational consequences.
