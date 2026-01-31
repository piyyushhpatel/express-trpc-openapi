import { router } from './trpc';
import { todoRouter } from './routes/todo/todo.route'

export const appRouter = router({
  todos: todoRouter
});

// Export type router type signature,
// NOT the router itself.
export type AppRouter = typeof appRouter;
