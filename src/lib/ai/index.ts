/**
 * Future server-side AI boundary. No provider calls, prompting, credentials,
 * background actions or persistence are implemented during Milestone 0.
 */
export type AIBoundary=Readonly<{status:"unconfigured";milestone:4}>;
export const aiBoundary:AIBoundary={status:"unconfigured",milestone:4};
