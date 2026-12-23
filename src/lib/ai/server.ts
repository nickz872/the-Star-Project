// Future server-only API adapter contract; deliberately no provider, keys, persistence, or network calls.
export type ServerAIBoundary = Readonly<{status:"unconfigured";externalActions:"disabled"}>;
