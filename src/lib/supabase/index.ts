/**
 * Milestone 0 boundary only. No SDK initialization, database schema, auth state,
 * network requests, secrets, or service role access are implemented.
 */
export type SupabaseBoundary = Readonly<{status:"unconfigured";milestone:1}>;
export const supabaseBoundary:SupabaseBoundary={status:"unconfigured",milestone:1};
