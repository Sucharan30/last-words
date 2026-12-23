-- ==============================================================================
-- THE LAST WORDS: GENERATIONS EXCHANGE
-- Migration 07: Explicit Postgres Role Grants for anon and authenticated
-- Ensures RLS policies control row access cleanly regardless of how migrations ran.
-- ==============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public-readable tables (row visibility governed strictly by RLS)
GRANT SELECT ON public.educational_topics TO anon, authenticated;
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT SELECT ON public.traditions TO anon, authenticated;
GRANT SELECT ON public.stories TO anon, authenticated;
GRANT SELECT ON public.story_traditions TO anon, authenticated;
GRANT SELECT ON public.story_media TO anon, authenticated;
GRANT SELECT ON public.game_puzzles TO anon, authenticated;

-- Public submissions: anon can ONLY insert (cannot read, update, or delete)
REVOKE ALL ON public.story_submissions FROM anon;
GRANT INSERT ON public.story_submissions TO anon;

-- Private tables: anon has ZERO privileges
REVOKE ALL ON public.admin_users FROM anon;
REVOKE ALL ON public.game_puzzle_solutions FROM anon;

-- Authenticated role table grants (enforced strictly by public.is_admin() RLS)
GRANT SELECT ON public.admin_users TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.educational_topics TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.traditions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.stories TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.story_traditions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.story_media TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.story_submissions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.game_puzzles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.game_puzzle_solutions TO authenticated;

-- Ensure helper function is executable
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;

-- Service role grants for server-side admin/submission routes
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
