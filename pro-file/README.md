# PRO-FILE platform build

PRO-FILE is being developed as an independent professional identity and social platform under the AXALIAI innovation portfolio. Unity Voice Interface remains part of the wider creator portfolio identity.

## Current product surface

The static front-end at `index.html` contains:
- Home feed with preview post creation, likes and feed filters
- Discover people and professional fields
- Profile and portfolio views
- Opportunities
- Responsive desktop and mobile navigation

The current interactions are browser-preview behavior. They do not yet create accounts or synchronize between devices.

## Backend foundation

`supabase/migrations/20270102000100_profile_mvp.sql` defines the first database layer:
- profiles
- posts
- follows
- projects
- comments
- Auth-to-profile trigger
- row-level security policies and explicit Data API grants

### Important deployment boundary

Do not apply this migration to the OneAIPlus, Legal, or Pinball Legacy Supabase projects. The project list currently contains no dedicated PRO-FILE database. Provisioning a new Supabase project may incur charges, so the schema is prepared but intentionally not applied.

Before connecting the browser:
1. Create or designate a dedicated PRO-FILE Supabase project and confirm its plan/cost.
2. Apply the migration and run security/health checks.
3. Configure Auth providers and allowed redirect URLs.
4. Add only the project URL and publishable key to the browser app. Never expose a service-role or secret key.
5. Connect profile, post, follow, project and comment queries through the signed-in user's Supabase session.
6. Verify RLS using at least two test accounts before any public launch.

Supabase now requires explicit grants for Data API exposure in addition to RLS. The migration includes explicit table grants and policies. Review the [Supabase Data API security guide](https://supabase.com/docs/guides/api/securing-your-api) before production use.

## Current stage

- Front-end interface: committed on the recovery branch.
- Database schema: prepared in source control, not applied to a live database.
- Authentication and persistent multi-user data: not connected.
- Production deployment and domain routing: not performed.
- Sample people and posts in the interface are illustrative, not real platform users or activity.

## Product principles

- PRO-FILE remains independently identifiable and operable, not a OneAIPlus sub-page.
- People can represent their professional identity beyond a résumé: skills, experience, projects, research, creations and opportunities.
- User-controlled publishing and privacy are core requirements.
- Self-reported information must not be presented as independently verified.
- Keep the MVP low-cost; do not create paid infrastructure or enable paid services without explicit approval.
