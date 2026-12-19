# AGENTS.md

## Communication

- Communicate with the user in Russian.
- Use English for all repository content.
- Obtain approval for implementation plans before major changes.
- Ask before introducing dependencies, changing architecture,
  modifying public APIs, or altering database schemas.

## Development

- Follow existing project conventions.
- Keep changes scoped to the task.
- Avoid unrelated refactoring.
- Prefer simple, explicit solutions.
- Avoid premature abstractions and speculative features.
- Do not add unnecessary dependencies or configuration.
- Do not introduce backward compatibility unless required.
- Do not leave dead code or placeholder implementations.
- Write comments only to explain non-obvious decisions.
- Do not generate documentation or summary files unless requested.
- Run relevant tests and checks before completing a task.

## Git

- Never commit or push without explicit user approval.
- Never create pull requests without explicit user approval.
- Use Conventional Commits.
- Use lowercase imperative subjects without a trailing period.
- Limit commit headers to 72 characters.
- Do not use emojis in commit messages.
- Do not add AI attribution or co-author trailers.

### Commit format

<type>(<scope>): <description>

Scope is optional.

Allowed types: feat, fix, refactor, perf, docs, test, build,
ci, chore, revert.

### Commit atomicity

- Each commit must contain one logical change.
- Keep commits small, self-contained, and independently reviewable.
- Target 100–200 changed lines per commit.
- Ask for approval before exceeding 300 changed lines.
- Exclude generated files and lockfiles from line limits.
- Split large features into incremental, working commits.
- Keep refactoring separate from functional changes.
- Keep related tests in the same commit as the implementation.
- Do not mix formatting changes with functional changes.
- Each commit must leave the project in a working state.
- Never split changes arbitrarily to satisfy line limits.
- Propose a commit breakdown before committing large changes.

### Branch naming

<type>/<kebab-case-description>

## Security

- Never commit secrets, credentials, or local environment files.
- Keep proprietary business logic out of this repository.
