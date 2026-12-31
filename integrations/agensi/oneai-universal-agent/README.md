# OneAI Universal Agent — Agensi package

This folder contains the first agent-facing marketplace integration for the original Unity AI / OneAI project.

## Files

- `SKILL.md`: portable agent workflow instructions.

## Product boundary

This package does not replace the Next.js assistant, the XParallel backend, or the original repository. The application remains the source of truth. The skill is a separate distribution format for compatible agents.

## Build the Agensi upload

Create a ZIP whose root contains `SKILL.md`:

```bash
cd integrations/agensi/oneai-universal-agent
zip -r oneai-universal-agent.zip SKILL.md
```

Upload that ZIP through Agensi Creator Studio. The repository folder itself is not an Agensi listing and this commit does not publish anything to Agensi.

## Before a paid listing

1. Create/verify the creator account and payout eligibility.
2. Review the generated Agensi tool suggestions. Keep only tools actually needed and available.
3. Test each tool and its current price from the connected agent.
4. Confirm the skill never exposes `XP_TOKEN` or private backend configuration.
5. Start with a free listing; consider paid pricing only after testing demand.

## Current integration scope

The skill can guide research and analysis using the connected agent's capabilities. It can use Agensi voice tools when those tools are exposed at runtime. It only calls XParallel when a real endpoint and server-side credentials are configured in the host environment; it does not invent a live endpoint or claim the backend ran when it did not.
