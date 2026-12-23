// Future server-side SSR auth boundary; type only. Do not import server credentials in client code.
export type ServerSupabaseBoundary = Readonly<{status:"unconfigured";sessionManagement:"future"}>;
