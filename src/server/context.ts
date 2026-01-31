import * as trpcExpress from '@trpc/server/adapters/express';

// created for each request
export const createContext = ({
  req,
  res,
}: trpcExpress.CreateExpressContextOptions) => ({}); // no context -- pass ({ req, res }) as any to get req and res in router handlers functions
export type Context = Awaited<ReturnType<typeof createContext>>;
