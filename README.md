## Branch Protection Validation
Testing repository governance as Developer 1.
Validating automatic dismissal of stale reviewer approvals.

# DevSecOps CI Baseline

A hands-on security engineering portfolio project focused on designing, implementing and validating a reusable secure CI/CD foundation. The objective is to demonstrate cloud security architecture and practical DevSecOps expertise, not simply pipeline automation.

## Portfolio architecture

This repository is the common security engineering foundation for two planned, independent application security projects:

| Repository (planned) | Application-specific security focus |
| --- | --- |
| `azure-healthcare-security` | Patient portal, health-data protection, fine-grained authorization, secure APIs and healthcare compliance mapping |
| `azure-trading-platform-security` | Customer identity, KYC integration, transaction integrity, secure APIs, financial-service integrations and resilience |

Each application will have its own architecture, threat model, security requirements, infrastructure, risk assessment, control validation and deployment policies. Shared CI/CD controls will be adapted to each application's risk profile.

## Baseline implementation roadmap

- [x] Initialize GitHub repository and default branch.
- [ ] Build a minimal Node.js reference application and automated tests.
- [ ] Establish GitHub Actions CI build and test workflow.
- [ ] Implement secret scanning, static analysis and dependency vulnerability scanning.
- [ ] Validate container images, generate SBOMs and scan infrastructure-as-code.
- [ ] Enforce appropriate security quality gates and document exceptions.
- [ ] Introduce deployment, dynamic testing and workload security controls.
- [ ] Demonstrate findings, remediation, re-testing and evidence collection.

## Planned tools and controls

GitHub Actions, Gitleaks, CodeQL, ESLint/Jest, Dependabot, Trivy, Docker, Terraform/Checkov, and OWASP ZAP. Additional Azure and Kubernetes controls will be evaluated in the application-specific projects.

## Engineering principles

- Least privilege and secure defaults.
- Shift-left security supported by runtime and monitoring controls.
- Version-controlled, repeatable security checks with evidence of enforcement.
- Document risk decisions, threat models, control coverage and remediation.
- Use synthetic data and fictional application environments; never commit real patient records, trading data, credentials or employer-specific information.

## Current status

Repository initialized. Application code, CI workflows and security controls are planned and will be implemented and validated incrementally. This is a learning and demonstration environment, not a certified or production-ready system.
