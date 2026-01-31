import fs from 'node:fs/promises';

import express from 'express'
import * as trpcExpress from '@trpc/server/adapters/express';
import { createOpenApiExpressMiddleware } from 'trpc-to-openapi'

import { appRouter } from './server/index'
import { createContext } from './server/context'
import { openapiDocument } from './openapi';

fs.writeFile('openapi-specification.json', JSON.stringify(openapiDocument, null, 4), 'utf8')

const app = express()
const PORT = process.env.PORT ?? 8080

app.get('/', (req, res) => {
    res.json({ msg: 'Server is up and running'})
})

app.get('/openapi', (req, res) => {
    return res.json(openapiDocument)
})

app.use('/api', createOpenApiExpressMiddleware({
    router: appRouter,
    createContext,

}))

app.use(
  '/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
);

app.listen(PORT, () => {
    console.log('Server is up and running on PORT %v', PORT)
})
