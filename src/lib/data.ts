// =============================================================================
// HOW TO ADD A NEW SKILL:
// 1. Add a provider to `providerConfigs` if it doesn't exist yet
// 2. Add a skill to the `skillConfigs` array below - only `name`, `description`,
//    `author`, `provider`, `github`, and `tags` are required.
//    Everything else is auto-generated.
// =============================================================================

// --- Provider config (add new providers here) --------------------------------

interface ProviderConfig {
  name: string;
  icon: string;
  color: string;
}

const providerConfigs: Record<string, ProviderConfig> = {
  figma:      { name: "Figma",      icon: "/icons/figma.svg",      color: "#A259FF" },
  aws:        { name: "AWS",        icon: "/icons/aws.svg",        color: "#FF9900" },
  opt:        { name: "OPT Standards", icon: "/icons/opt.svg",       color: "#0b5cab" },
  architect:  { name: "Architect",     icon: "/icons/architect.svg",  color: "#6366f1" },
  photon:     { name: "Photon",       icon: "/icons/photon.svg",     color: "#ec4899" },
  kafka:      { name: "Kafka",        icon: "/icons/kafka.svg",      color: "#231f20" },
  eac:        { name: "EAC",          icon: "/icons/eac.svg",        color: "#0ea5e9" },
  playwright: { name: "Playwright",   icon: "/icons/playwright.svg", color: "#2ead33" },
  jules:      { name: "Jules",        icon: "/icons/jules.svg",      color: "#f97316" },
  truecd:     { name: "TrueCD",       icon: "/icons/truecd.svg",     color: "#14b8a6" },
};

// --- Skill config (add new skills here) --------------------------------------

interface SkillConfig {
  name: string;
  description: string;
  author: string;
  provider: string;       // must match a key in providerConfigs
  github: string;         // full github URL
  tags: string[];
  featured?: boolean;     // default: false
  skillFlag?: string;     // overrides the auto-generated --skill flag
  longDescription?: string;
}


const skillConfigs: SkillConfig[] = [
  // ---- Figma ----
  {
    name: "Figma to Code",
    description: "Convert Figma designs directly into production-ready React components with pixel-perfect accuracy.",
    author: "Figma",
    provider: "figma",
    github: "https://github.com/figma/skills",
    tags: ["figma", "react", "design", "components"],
    featured: true,

    longDescription: `Transform Figma designs into clean, production-ready React components. This skill reads Figma file data and generates accurate code.

## Features

- Pixel-perfect component generation
- Responsive layout support
- Design token extraction
- Component variant handling`,
  },

  // ---- AWS ----
  {
    name: "AWS Lambda Functions",
    description: "Build and deploy AWS Lambda functions with proper IAM roles, API Gateway integration, and CloudFormation templates.",
    author: "AWS",
    provider: "aws",
    github: "https://github.com/aws/skills",
    skillFlag: "lambda",
    tags: ["aws", "lambda", "serverless", "cloud"],
    featured: true,

    longDescription: `Create and deploy AWS Lambda functions following AWS best practices. Includes IAM role configuration, API Gateway setup, and infrastructure as code.

## Features

- Lambda function scaffolding
- IAM role generation
- API Gateway integration
- CloudFormation/SAM templates`,
  },

  // ---- Architect ----
  {
    name: "Architect",
    description: "Design scalable system architectures with best practices for microservices, event-driven patterns, API design, and infrastructure planning.",
    author: "OPT Engineering",
    provider: "architect",
    github: "https://github.com/opt-org/standards",
    skillFlag: "architect",
    tags: ["architecture", "microservices", "api", "design"],
    featured: true,

    longDescription: `Guide AI agents to produce well-architected system designs that follow enterprise patterns and scalability principles.

## Architecture Patterns

- Microservices with bounded contexts aligned to business domains
- Event-driven architecture using message brokers (Kafka, RabbitMQ)
- CQRS and Event Sourcing where read/write workloads differ significantly
- API Gateway pattern for cross-cutting concerns (auth, rate limiting, logging)
- Circuit breaker and bulkhead patterns for resilience

## API Design Standards

- RESTful APIs following OpenAPI 3.0 specification
- Consistent resource naming: plural nouns, kebab-case
- Pagination via cursor-based tokens, not offset
- Versioning via URL path (/v1/) not headers
- Standard error response envelope with correlation IDs

## Infrastructure & Observability

- Infrastructure as Code (Terraform or CloudFormation)
- 12-factor app principles for all services
- Structured logging with correlation IDs across service boundaries
- Distributed tracing via OpenTelemetry
- Health checks: liveness, readiness, and startup probes
- SLO/SLI definitions required for all production services`,
  },
  {
    name: "Python Standards",
    description: "Enforce organization Python coding standards including PEP 8, type hints, docstrings, project structure, and testing conventions.",
    author: "OPT Engineering",
    provider: "opt",
    github: "https://github.com/opt-org/standards",
    skillFlag: "python-standards",
    tags: ["python", "standards", "linting", "testing"],
    featured: true,

    longDescription: `Enforce your organization's Python coding standards automatically. This skill teaches AI agents to write Python code that conforms to your team's conventions, beyond basic PEP 8.

## Rules Enforced

- PEP 8 compliance with org-specific line length (120 chars)
- Type hints required on all public functions and methods
- Google-style docstrings on all modules, classes, and public functions
- Import ordering: stdlib, third-party, local (enforced via isort config)
- No bare except clauses; always catch specific exceptions
- Use pathlib over os.path for file operations
- Prefer f-strings over .format() or % formatting

## Project Structure

- src/ layout with pyproject.toml (no setup.py)
- Tests in tests/ mirroring src/ structure
- Minimum 80% test coverage required
- Use pytest with fixtures, no unittest.TestCase
- conftest.py for shared fixtures

## Logging & Error Handling

- Use structlog for structured logging, never print()
- Custom exception hierarchy inheriting from base OPTError
- All API responses must use standard envelope format`,
  },
  {
    name: "Java Standards",
    description: "Enforce organization Java coding standards including naming conventions, Spring Boot patterns, Maven structure, and Checkstyle rules.",
    author: "OPT Engineering",
    provider: "opt",
    github: "https://github.com/opt-org/standards",
    skillFlag: "java-standards",
    tags: ["java", "standards", "spring", "maven"],
    featured: true,

    longDescription: `Enforce your organization's Java coding standards automatically. This skill ensures all Java code follows enterprise conventions for Spring Boot applications.

## Rules Enforced

- Google Java Style Guide with org overrides
- All classes must have Javadoc with @author and @since tags
- Use constructor injection, never field injection (@Autowired on fields)
- Prefer Optional over null returns for service methods
- Records for DTOs, immutable value objects
- Lombok allowed only for @Slf4j, @Builder, @Data on DTOs

## Spring Boot Conventions

- Controller → Service → Repository layered architecture
- Global exception handler via @ControllerAdvice
- Validation via Jakarta Bean Validation annotations
- Profiles: dev, staging, prod with externalized config
- Actuator health endpoints required for all services

## Build & Testing

- Maven multi-module with parent POM
- JUnit 5 + Mockito for unit tests, Testcontainers for integration
- Minimum 75% line coverage enforced via JaCoCo
- SonarQube quality gate must pass before merge`,
  },
  {
    name: "UX Standards",
    description: "Enforce organization UX and accessibility standards including WCAG 2.1 AA, design tokens, responsive patterns, and component guidelines.",
    author: "OPT Design",
    provider: "opt",
    github: "https://github.com/opt-org/standards",
    skillFlag: "ux-standards",
    tags: ["ux", "accessibility", "design", "wcag"],

    longDescription: `Enforce your organization's UX and accessibility standards across all frontend code. This skill ensures consistent, accessible user experiences.

## Accessibility (WCAG 2.1 AA)

- All images must have meaningful alt text (not "image" or "icon")
- Color contrast ratio minimum 4.5:1 for normal text, 3:1 for large text
- All interactive elements must be keyboard navigable
- Focus indicators must be visible (no outline: none without replacement)
- ARIA labels required on icon-only buttons and non-semantic elements
- Skip navigation link required on all pages

## Design Tokens

- Use org design tokens for colors, spacing, typography (never hardcode)
- 4px grid system for all spacing (4, 8, 12, 16, 24, 32, 48, 64)
- Typography scale: xs(12), sm(14), base(16), lg(18), xl(20), 2xl(24), 3xl(30)
- Border radius: sm(4), md(8), lg(12), xl(16), full(9999)

## Responsive & Components

- Mobile-first approach: design for 320px, enhance upward
- Breakpoints: sm(640), md(768), lg(1024), xl(1280)
- Touch targets minimum 44x44px on mobile
- Loading states required for all async operations
- Error states must provide actionable guidance, not just error codes
- Form validation must show inline errors, not just toast/alert`,
  },

  // ---- Photon ----
  {
    name: "Photon",
    description: "Build high-performance real-time multiplayer backends with Photon networking, room management, and state synchronization.",
    author: "Photon Engine",
    provider: "photon",
    github: "https://github.com/photon-engine/skills",
    skillFlag: "photon",
    tags: ["realtime", "multiplayer", "networking", "gamedev"],
    featured: true,

    longDescription: `Build real-time multiplayer applications using Photon's networking infrastructure. This skill covers room management, state sync, and best practices for low-latency communication.

## Features

- Photon Realtime and PUN2 integration patterns
- Room creation, matchmaking, and lobby management
- State synchronization with interpolation and prediction
- Custom authentication and webhook configuration
- Bandwidth optimization and serialization strategies`,
  },

  // ---- Kafka ----
  {
    name: "Kafka Streams",
    description: "Build event-driven data pipelines with Apache Kafka including producers, consumers, stream processing, and schema management.",
    author: "OPT Engineering",
    provider: "kafka",
    github: "https://github.com/opt-org/standards",
    skillFlag: "kafka-streams",
    tags: ["kafka", "streaming", "events", "data"],
    featured: true,

    longDescription: `Build robust event-driven architectures with Apache Kafka. This skill covers producer/consumer patterns, stream processing, and operational best practices.

## Producer & Consumer Patterns

- Idempotent producers with exactly-once semantics
- Consumer group management and partition assignment
- Dead letter queues for failed message handling
- Avro/Protobuf schemas with Schema Registry
- Transactional messaging across topics

## Stream Processing

- Kafka Streams DSL for stateful transformations
- Windowed aggregations (tumbling, hopping, session)
- KTable and GlobalKTable for enrichment joins
- Interactive queries for serving state stores
- Exactly-once stream processing guarantees

## Operations

- Topic naming conventions: domain.entity.event
- Partition strategy aligned to key cardinality
- Retention policies and compaction configuration
- Monitoring via JMX metrics and consumer lag alerts`,
  },

  // ---- EAC ----
  {
    name: "EAC Compliance",
    description: "Enforce Enterprise Architecture Compliance standards including governance policies, technology radar, and integration patterns.",
    author: "OPT Governance",
    provider: "eac",
    github: "https://github.com/opt-org/standards",
    skillFlag: "eac-compliance",
    tags: ["compliance", "governance", "enterprise", "standards"],
    featured: true,

    longDescription: `Ensure all code and architecture decisions comply with Enterprise Architecture Committee (EAC) governance standards.

## Governance Policies

- All new services must have an Architecture Decision Record (ADR)
- Technology choices must align with the approved Technology Radar
- No shadow IT: all cloud resources must be provisioned via approved IaC
- Data classification labels required on all data stores
- Third-party library approvals via EAC review board

## Integration Standards

- All inter-service communication via approved API Gateway
- Synchronous calls limited to 3-hop maximum depth
- Async messaging preferred for cross-domain communication
- Standard contract-first API design with OpenAPI spec
- Consumer-driven contract testing required

## Security & Data

- OWASP Top 10 compliance mandatory
- PII data must be encrypted at rest and in transit
- Secrets managed via approved vault (never in code or env vars)
- Audit logging required for all data mutations
- Data retention policies enforced per classification tier`,
  },

  // ---- Playwright ----
  {
    name: "Playwright Testing",
    description: "Write end-to-end tests with Playwright including page objects, fixtures, visual regression, and CI pipeline integration.",
    author: "OPT QA",
    provider: "playwright",
    github: "https://github.com/opt-org/standards",
    skillFlag: "playwright",
    tags: ["testing", "e2e", "automation", "playwright"],
    featured: true,

    longDescription: `Write robust end-to-end tests using Playwright following team conventions and best practices for reliable test automation.

## Test Structure

- Page Object Model for all page interactions
- Custom fixtures for authentication and test data setup
- Test tagging: @smoke, @regression, @critical
- Parallel execution with worker isolation
- Shared authentication state via storageState

## Best Practices

- Use locators with data-testid attributes, never CSS selectors
- Auto-waiting built in; never use explicit sleep/wait
- Network mocking for external API dependencies
- Visual regression with screenshot comparison
- Accessibility checks via axe-core integration

## CI Integration

- Run on every PR with GitHub Actions / Jenkins
- Retry flaky tests up to 2 times with trace on failure
- HTML report generation with trace viewer artifacts
- Shard tests across multiple CI runners for speed
- Separate smoke suite for deployment verification`,
  },

  // ---- Jules ----
  {
    name: "Jules Workflows",
    description: "Automate development workflows with Jules including task orchestration, code review automation, and deployment pipelines.",
    author: "Jules Team",
    provider: "jules",
    github: "https://github.com/jules-ai/skills",
    skillFlag: "jules-workflows",
    tags: ["automation", "workflows", "ci", "devops"],
    featured: true,

    longDescription: `Automate complex development workflows with Jules. This skill covers task orchestration, automated code reviews, and deployment pipeline configuration.

## Workflow Automation

- Multi-step task orchestration with dependency graphs
- Automated code review with style and security checks
- PR labeling and routing based on file patterns
- Changelog generation from conventional commits
- Release management with semantic versioning

## Pipeline Patterns

- Build → Test → Security Scan → Deploy pipeline
- Environment promotion: dev → staging → prod
- Canary deployments with automated rollback
- Feature flag integration for progressive rollouts
- Slack/Teams notifications at pipeline milestones

## Quality Gates

- All PRs require passing tests and security scan
- Code coverage delta must not decrease
- No critical/high vulnerabilities in dependencies
- Performance benchmark comparison against baseline`,
  },

  // ---- TrueCD ----
  {
    name: "TrueCD Pipelines",
    description: "Build continuous delivery pipelines with TrueCD including multi-environment deployments, rollback strategies, and approval gates.",
    author: "TrueCD Team",
    provider: "truecd",
    github: "https://github.com/truecd/skills",
    skillFlag: "truecd-pipelines",
    tags: ["cd", "deployment", "pipelines", "infrastructure"],
    featured: true,

    longDescription: `Build enterprise-grade continuous delivery pipelines with TrueCD. Covers multi-environment deployments, approval workflows, and rollback strategies.

## Pipeline Configuration

- YAML-based pipeline definition with templating
- Multi-stage deployments with parallel and sequential steps
- Environment-specific variable injection and secrets
- Artifact promotion between stages
- Pipeline-as-code stored alongside application code

## Deployment Strategies

- Blue-green deployments with instant cutover
- Canary releases with traffic percentage control
- Rolling updates with configurable batch size
- Feature flag gating for dark launches
- Automated rollback on health check failure

## Governance & Approvals

- Manual approval gates for production deployments
- Change window enforcement (no deploys during freeze)
- Audit trail for all deployment activities
- Integration with ITSM for change ticket creation
- Compliance evidence collection for SOX/SOC2`,
  },
];

// =============================================================================
// AUTO-GENERATED - do not edit below this line
// =============================================================================

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildInstallCommand(github: string, flag: string): string {
  return `npx skills add ${github} --skill ${flag}`;
}

export interface Skill {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  author: string;
  providerSlug: string;
  github: string;
  installCommand: string;
  tags: string[];
  featured: boolean;
  downloads: number;
}

export interface Provider {
  slug: string;
  name: string;
  icon: string;
  skillCount: number;
  color: string;
}

export const skills: Skill[] = skillConfigs.map((c) => {
  const slug = toSlug(c.name);
  const flag = c.skillFlag ?? slug;
  return {
    slug,
    name: c.name,
    description: c.description,
    longDescription: c.longDescription,
    author: c.author,
    providerSlug: c.provider,
    github: c.github,
    installCommand: buildInstallCommand(c.github, flag),
    tags: c.tags,
    featured: c.featured ?? false,
    downloads: 0,
  };
});

export const providers: Provider[] = Object.entries(providerConfigs).map(
  ([slug, config]) => ({
    slug,
    name: config.name,
    icon: config.icon,
    color: config.color,
    skillCount: skills.filter((s) => s.providerSlug === slug).length,
  })
);

export function getSkillBySlug(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export function getSkillsByProvider(providerSlug: string): Skill[] {
  return skills.filter((s) => s.providerSlug === providerSlug);
}

export function getFeaturedSkills(): Skill[] {
  return skills.filter((s) => s.featured);
}

export function getTotalDownloads(): number {
  return skills.reduce((sum, s) => sum + s.downloads, 0);
}

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return n.toString();
}

export function searchSkills(query: string): Skill[] {
  const q = query.toLowerCase();
  return skills.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some((t) => t.includes(q)) ||
      s.author.toLowerCase().includes(q)
  );
}
