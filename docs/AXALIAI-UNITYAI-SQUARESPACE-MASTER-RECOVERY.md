# Axaliai / UnityAI — Squarespace Master Recovery Record

**Recovery date:** 2027-01-02  
**Primary domain:** https://axaliai.com  
**Priority historical application path:** https://axaliai.com/unityai  
**Repository:** https://github.com/axali-sys/Unity-AI-Voice-Interface  
**Recovery branch:** recovery/axaliai-pro-file-2027-01

## 1. Recovery objective

Preserve and reconstruct the original Axaliai Squarespace-domain information, plan, and especially the UnityAI experience associated with the historical path `axaliai.com/unityai`. Treat that path as a first-class historical destination and restoration target. Do not silently replace it with the newer homepage, `/assistant`, or a generic landing page.

The exact original Squarespace page tree and page editor state have not yet been exported. The route name and its importance are supplied by the owner; the implementation details below are recovered from repository artifacts and prior project records.

## 2. Confirmed historical identity and purpose

- **Axaliai:** umbrella identity and interface/development layer for connecting intelligence, infrastructure, agents, and applications.
- **UnityAI:** the voice-oriented assistant experience associated with Axaliai. Preserve the UnityAI name and its dedicated entry point.
- **XParallel:** separate execution and interoperability infrastructure behind the assistant; execution must retain authorization and human-approval boundaries.
- **Omni:** orchestration/workspace concept.
- **AI Memory:** saved knowledge and conversation continuity, distinct from transient chat history.

Original positioning recorded in `AXALIAI-DNA.md`: **“Axaliai — The DNA of AI.”** Axaliai is an architectural metaphor for the development, interface, routing, and interoperability layer; it is not a biological claim.

## 3. Recovered UnityAI / Axaliai application capabilities

The repository file `public/axaliai.html` (present on `feat/axaliai-infrastructure-website`) is titled **“Axaliai — Unified AI Workspace”** and contains the following interface and intended capabilities:

1. Axaliai assistant chat: text prompts and assistant responses.
2. UnityAI Voice: browser speech recognition for voice input and speech synthesis for spoken replies.
3. Conversation history: local browser history, with optional server-side conversation synchronization.
4. Text-file attachments: bounded text formats (for example TXT, MD, CSV, JSON, source files and logs).
5. AI Memory Space: search saved memory and save a conversation to memory.
6. XParallel Workbench: request a structured plan; the UI explicitly says planning is not execution.
7. XParallel Knowledge: query project knowledge.
8. Configurable XParallel API base URL and bearer token, with the token stored in session storage in that historical implementation.
9. Provider separation: the page states that AI provider credentials belong in server-side environment settings, not the browser.

The page calls these API paths: `/health`, `/chat`, `/world/plan`, `/ask`, `/conversations`, `/memory/search`, and `/memory/save`. These are code-level references only; live availability, authentication, persistence, provider configuration, and security must be re-tested before public release.

Source: https://github.com/axali-sys/Unity-AI-Voice-Interface/blob/feat/axaliai-infrastructure-website/public/axaliai.html

## 4. Recovered Squarespace embed

The historical Squarespace bridge source is `squarespace/axaliai-xparallel.html` on branch `axaliai-squarespace-bridge-live`.

It is a compact Axaliai front end branded **AXALIAI / DNA OF AI**, labelled **Omni**, with:
- prompt input and response panel;
- send action calling `POST https://api.axaliai.com/public/ask`;
- browser microphone input where supported;
- no API key embedded in the page.

Source: https://github.com/axali-sys/Unity-AI-Voice-Interface/blob/axaliai-squarespace-bridge-live/squarespace/axaliai-xparallel.html

This is an embed artifact, not proof of the complete original Squarespace page or of a live API today.

## 5. Original public website plan

The Axaliai umbrella website plan records these 12 sections:
1. Home
2. About
3. Infrastructure
4. Technologies
5. AI Systems
6. Solutions
7. Developer Platform
8. API Services
9. Documentation
10. Research & Innovation
11. Security
12. Contact

Architecture catalogue:
- AI Core — intelligence and model access.
- Omni — workflow orchestration.
- Parallel Intelligence — multi-system collaboration and comparison.
- XParallel — execution and interoperability infrastructure.
- OmniMemory / Knowledge Genome — knowledge records, provenance and retrieval.
- Engineering Fabric — build, repair and developer tooling.
- Security and identity — authorization, secrets, audit and workspace boundaries.

Sources:
- https://github.com/axali-sys/Unity-AI-Voice-Interface/blob/feat/axaliai-infrastructure-website/docs/AXALIAI_INFRASTRUCTURE_WEBSITE_PLAN.md
- https://github.com/axali-sys/Unity-AI-Voice-Interface/blob/feat/axaliai-infrastructure-website/docs/WEBSITE_CONTENT_AND_API_CATALOG.md
- https://github.com/axali-sys/Unity-AI-Voice-Interface/blob/feat/axaliai-infrastructure-website/AXALIAI-DNA.md

## 6. UnityAI route restoration plan

**Required route:** `/unityai` under `axaliai.com`.

Restoration sequence:
1. Preserve the Axaliai public homepage at `/` as the umbrella website.
2. Reconstruct the dedicated UnityAI application at `/unityai`, using the recovered unified-workspace source as a reference rather than overwriting it blindly.
3. Retain UnityAI voice as a defining capability, with text chat available as an accessible companion.
4. Reconnect XParallel only through verified server-side endpoints and documented authorization.
5. Restore conversation history and AI Memory as separate functions; test workspace isolation and user authorization.
6. Keep XParallel planning distinct from execution; execution requires explicit authorization.
7. Verify API methods, authentication, schemas, provider configuration, persistence, error handling, mobile layout, and browser voice support.
8. Recreate the Squarespace page/content inventory from an actual site export or owner-provided records where repository evidence is missing.
9. Deploy a review preview first. Do not alter DNS, transfer the domain, incur paid charges, or replace the Squarespace site without explicit approval.

## 7. Evidence boundaries and missing material

### Recovered from repository
- Axaliai DNA and umbrella positioning.
- 12-section website sitemap and implementation plan.
- Architecture/service catalogue and API publication policy.
- Unified Axaliai workspace HTML with UnityAI voice, memory, conversation history, attachments, and XParallel modes.
- Squarespace bridge embed source.

### Not yet recovered or verified
- Exact original Squarespace editor page tree and unpublished revisions.
- Exact original visual design and all original image/logo assets.
- Direct Squarespace export, account settings, billing or domain/DNS history.
- Definitive source-code proof that the old Squarespace route `/unityai` was implemented as a standalone page at that exact path.
- Current live status of `api.axaliai.com` and every API route referenced by historical code.

The owner has explicitly identified `axaliai.com/unityai` as the important historical path. Preserve it as the restoration target, while marking its exact original Squarespace implementation as awaiting source evidence.

## 8. Release and integrity rules

- Do not conflate a code artifact with a verified production service.
- Do not claim the original Squarespace site has been fully recovered until the original export/page data is obtained.
- Keep Axaliai, UnityAI, and XParallel identities and responsibilities distinct.
- No secrets in client-side code.
- No destructive merge, DNS edit, domain transfer, paid service, or production cutover without explicit authorization.
- Preserve the historical implementation and its provenance; document any modernization separately.
