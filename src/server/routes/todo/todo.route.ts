import { router, publicProcedure } from '../../trpc'
import { z } from 'zod'
import { getAllTodosOutputModel, Todo, TodoCreateInput, todoModel } from './models'


// Mock todo data
const TODOS: Todo[] = [{ id: '1', isCompleted: false, title: 'Learn something new', description: 'check node.js or python stuff'}]

export const todoRouter = router({
    getAllTodos: publicProcedure
    .meta({
        openapi: {
            method: 'GET',
            path: '/todos',
            tags: ['Todo'],
            description: 'Returns all the todos'
        }
    })
    .input(z.undefined())
    .output(getAllTodosOutputModel)
    .query((opts) => {
        console.log(opts)
        return {
            todos: TODOS
        }
    }),
    createTodo: publicProcedure
    .meta({
        openapi: {
            method: 'POST',
            path: '/todos',
            tags: ['Todo'],
            description: 'Creates a todo'
        }
    })
    .input(z.object({ title: z.string() }))
    .output(z.object({ todo: todoModel })).mutation((opts) => {
        console.log(opts)
        const todo = {id: '2', title: opts.input.title, description: 'none', isCompleted: false }
        TODOS.push(todo)
        return {
            todo
        }
    })
})
