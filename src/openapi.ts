import { generateOpenApiDocument } from 'trpc-to-openapi'
import { appRouter } from './server'


export const openapiDocument = generateOpenApiDocument(appRouter, {
    baseUrl: 'http://localhost:8080',
    title: 'TODO api server',
    version: '1.0.0'
})
