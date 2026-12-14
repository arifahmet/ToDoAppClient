# Security Policy

## Supported versions

The following table identifies the versions that receive security fixes:

| Version | Supported |
| ------- | --------- |
| Latest `master` branch | Yes |
| Latest stable release branch | Yes |
| Pull request and feature branches | No |
| Older release branches and commits | No |

Security fixes are first made on `master`. If necessary, they may be applied to
the latest stable release branch.

When a release is published, its branch and release notes should identify the
applicable version and summarize the changes included in that release.

## Reporting a vulnerability

Please report suspected vulnerabilities privately through GitHub's **Report a
vulnerability** feature on the repository's **Security** tab. Do not disclose
the vulnerability in a public issue, discussion, pull request, or commit.

If private vulnerability reporting is unavailable, contact the repository
maintainers privately through GitHub and do not include sensitive details in a
publicly accessible message.

Include, when possible:

- the affected file, endpoint, dependency, or configuration;
- a description of the security impact;
- steps required to reproduce the issue;
- affected versions or commits;
- any relevant logs or proof of concept; and
- a suggested remediation, if available.

Please remove credentials, tokens, personal data, and unrelated application data
from any report or reproduction.

## What to report

Please report vulnerabilities that have a realistic security impact, including:

- authentication or authorization failures;
- exposure of credentials or sensitive data;
- cross-site scripting or other client-side injection;
- unsafe handling of API responses or untrusted input;
- dependency vulnerabilities that are reachable in this project; and
- security misconfiguration affecting confidentiality or integrity.

Automated dependency notifications alone are not proof of an exploitable issue.
When reporting a dependency finding, indicate whether and how the affected
package is used.

## Handling and disclosure

Maintainers may ask for additional information and will assess the report before
deciding whether to accept, reject, or defer it.

Where practical, maintainers may coordinate a private fix and a disclosure date
with the reporter. Please give maintainers reasonable time to investigate and
remediate a valid issue before making technical details public.

This policy does not authorize testing that disrupts the service, accesses other
users' data, or violates applicable law.
